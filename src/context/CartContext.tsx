import type { ReactNode } from 'react';
import { createContext, useCallback, useContext, useEffect, useReducer, useState } from 'react';
import type { PrescriptionConfig } from '../types/prescription';
import type { CartItem } from '../types/product';
import { buildCartLineId } from '../utils/prescriptionValidation';

const STORAGE_KEY = 'shree_shyam_optics_cart_v2';

/* ─── State & Reducer (exported for unit tests) ─────────────── */
export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | {
      type: 'ADD_ITEM';
      payload: {
        productId: string;
        colorName: string;
        qty?: number;
        prescription?: PrescriptionConfig;
      };
    }
  | { type: 'UPDATE_QTY'; payload: { lineId: string; qty: number } }
  | { type: 'REMOVE_ITEM'; payload: { lineId: string } }
  | { type: 'CLEAR_CART' };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { productId, colorName, qty = 1, prescription } = action.payload;
      const safeQty = Math.max(1, qty);
      const lineId = buildCartLineId(productId, colorName, prescription);
      const existingIdx = state.items.findIndex((i) => i.lineId === lineId);
      if (existingIdx !== -1) {
        return {
          items: state.items.map((item, idx) =>
            idx === existingIdx ? { ...item, qty: Math.min(20, item.qty + safeQty) } : item
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { lineId, productId, colorName, qty: Math.min(20, safeQty), prescription },
        ],
      };
    }
    case 'UPDATE_QTY': {
      const { lineId, qty } = action.payload;
      if (qty <= 0) {
        return { items: state.items.filter((i) => i.lineId !== lineId) };
      }
      return {
        items: state.items.map((item) =>
          item.lineId === lineId ? { ...item, qty: Math.min(20, qty) } : item
        ),
      };
    }
    case 'REMOVE_ITEM': {
      return { items: state.items.filter((i) => i.lineId !== action.payload.lineId) };
    }
    case 'CLEAR_CART':
      return { items: [] };
  }
}

function loadInitialCart(): CartState {
  if (typeof window === 'undefined') return { items: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(
        (item): item is CartItem =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as CartItem).productId === 'string' &&
          typeof (item as CartItem).colorName === 'string' &&
          typeof (item as CartItem).qty === 'number' &&
          (item as CartItem).qty > 0
      );
      return {
        items: valid.map((item) => ({
          ...item,
          lineId:
            item.lineId || buildCartLineId(item.productId, item.colorName, item.prescription),
        })),
      };
    }
  } catch {
    // Ignore corrupted storage
  }
  return { items: [] };
}

function persistCart(items: CartItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // If large image dataUrl exceeds quota, persist metadata without discarding prescription info
    try {
      const stripped = items.map((item) =>
        item.prescription?.upload?.previewDataUrl
          ? {
              ...item,
              prescription: {
                ...item.prescription,
                upload: {
                  ...item.prescription.upload,
                  previewDataUrl: undefined,
                },
              },
            }
          : item
      );
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
    } catch {
      // Ignore unrecoverable storage quota errors
    }
  }
}

/* ─── Context ────────────────────────────────────────────────── */
interface CartContextValue {
  items: CartItem[];
  totalQty: number;
  addItem: (
    productId: string,
    colorName: string,
    qty?: number,
    prescription?: PrescriptionConfig
  ) => void;
  updateQty: (lineId: string, qty: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  toggleCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    persistCart(state.items);
  }, [state.items]);

  const totalQty = state.items.reduce((sum, i) => sum + i.qty, 0);

  const addItem = useCallback(
    (
      productId: string,
      colorName: string,
      qty?: number,
      prescription?: PrescriptionConfig
    ) => {
      dispatch({ type: 'ADD_ITEM', payload: { productId, colorName, qty, prescription } });
    },
    []
  );

  const updateQty = useCallback((lineId: string, qty: number) => {
    dispatch({ type: 'UPDATE_QTY', payload: { lineId, qty } });
  }, []);

  const removeItem = useCallback((lineId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { lineId } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalQty,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        isCartOpen,
        openCart,
        toggleCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
