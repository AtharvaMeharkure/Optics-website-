import { describe, expect, it } from 'vitest';
import type { PrescriptionConfig } from '../types/prescription';
import { EMPTY_EYE_VALUES, EMPTY_MANUAL_PRESCRIPTION } from '../types/prescription';
import { buildCartLineId } from '../utils/prescriptionValidation';
import { cartReducer, type CartState } from './CartContext';

const empty: CartState = { items: [] };

const rxOne: PrescriptionConfig = {
  option: 'have-prescription',
  lensType: 'single-vision',
  method: 'manual',
  manual: {
    ...EMPTY_MANUAL_PRESCRIPTION,
    right: { ...EMPTY_EYE_VALUES, sph: '-1.50', noCyl: true, noAdd: true },
    left: { ...EMPTY_EYE_VALUES, sph: '-1.25', noCyl: true, noAdd: true },
    pdBinocular: '62',
  },
};

const rxTwo: PrescriptionConfig = {
  option: 'have-prescription',
  lensType: 'blue-light',
  method: 'manual',
  manual: {
    ...EMPTY_MANUAL_PRESCRIPTION,
    right: { ...EMPTY_EYE_VALUES, sph: '+2.00', noCyl: true, noAdd: true },
    left: { ...EMPTY_EYE_VALUES, sph: '+1.75', noCyl: true, noAdd: true },
    pdBinocular: '64',
  },
};

describe('cartReducer with prescriptions', () => {
  it('adds a new eyewear item with colour', () => {
    const state = cartReducer(empty, {
      type: 'ADD_ITEM',
      payload: { productId: 'meridian-square', colorName: 'Midnight Navy' },
    });
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({
      productId: 'meridian-square',
      colorName: 'Midnight Navy',
      qty: 1,
    });
  });

  it('merges duplicate product + colour + identical prescription', () => {
    let state = cartReducer(empty, {
      type: 'ADD_ITEM',
      payload: { productId: 'meridian-square', colorName: 'Midnight Navy', prescription: rxOne },
    });
    state = cartReducer(state, {
      type: 'ADD_ITEM',
      payload: { productId: 'meridian-square', colorName: 'Midnight Navy', prescription: rxOne },
    });
    expect(state.items).toHaveLength(1);
    expect(state.items[0].qty).toBe(2);
  });

  it('creates separate cart lines for different prescriptions on the same frame and colour', () => {
    let state = cartReducer(empty, {
      type: 'ADD_ITEM',
      payload: { productId: 'meridian-square', colorName: 'Midnight Navy', prescription: rxOne },
    });
    state = cartReducer(state, {
      type: 'ADD_ITEM',
      payload: { productId: 'meridian-square', colorName: 'Midnight Navy', prescription: rxTwo },
    });
    expect(state.items).toHaveLength(2);
    expect(state.items[0].prescription?.lensType).toBe('single-vision');
    expect(state.items[1].prescription?.lensType).toBe('blue-light');
  });

  it('updates item quantity and removes by lineId', () => {
    let state = cartReducer(empty, {
      type: 'ADD_ITEM',
      payload: { productId: 'atelier-round-ti', colorName: 'Brushed Silver', qty: 2 },
    });
    const lineId = buildCartLineId('atelier-round-ti', 'Brushed Silver');

    state = cartReducer(state, { type: 'UPDATE_QTY', payload: { lineId, qty: 4 } });
    expect(state.items[0].qty).toBe(4);

    state = cartReducer(state, { type: 'UPDATE_QTY', payload: { lineId, qty: 0 } });
    expect(state.items).toHaveLength(0);
  });

  it('removes a specific configured item without affecting others', () => {
    let state = cartReducer(empty, {
      type: 'ADD_ITEM',
      payload: { productId: 'meridian-square', colorName: 'Midnight Navy', prescription: rxOne },
    });
    state = cartReducer(state, {
      type: 'ADD_ITEM',
      payload: { productId: 'meridian-square', colorName: 'Midnight Navy', prescription: rxTwo },
    });
    const lineOne = buildCartLineId('meridian-square', 'Midnight Navy', rxOne);
    state = cartReducer(state, { type: 'REMOVE_ITEM', payload: { lineId: lineOne } });
    expect(state.items).toHaveLength(1);
    expect(state.items[0].prescription?.lensType).toBe('blue-light');
  });
});
