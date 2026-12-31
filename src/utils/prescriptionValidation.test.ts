import { describe, expect, it } from 'vitest';
import { EMPTY_EYE_VALUES, EMPTY_MANUAL_PRESCRIPTION } from '../types/prescription';
import {
  formatPrescriptionSummary,
  validateManualPrescription,
  validatePrescriptionConfig,
  validatePrescriptionFile,
} from './prescriptionValidation';

describe('prescriptionValidation', () => {
  it('accepts valid positive and negative SPH/CYL powers with empty optional fields', () => {
    const res = validateManualPrescription({
      ...EMPTY_MANUAL_PRESCRIPTION,
      right: { ...EMPTY_EYE_VALUES, sph: '-2.50', cyl: '-0.75', axis: '90', add: '' },
      left: { ...EMPTY_EYE_VALUES, sph: '+1.25', noCyl: true, noAdd: true },
      pdBinocular: '',
    });
    expect(res.valid).toBe(true);
  });

  it('rejects non-0.25 increments in SPH', () => {
    const res = validateManualPrescription({
      ...EMPTY_MANUAL_PRESCRIPTION,
      right: { ...EMPTY_EYE_VALUES, sph: '-1.33', noCyl: true, noAdd: true },
      left: { ...EMPTY_EYE_VALUES, sph: '0.00', noCyl: true, noAdd: true },
    });
    expect(res.valid).toBe(false);
    expect(res.right.sph).toMatch(/0\.25/);
  });

  it('requires AXIS (0-180) when non-zero CYL is entered and rejects invalid AXIS', () => {
    const missing = validateManualPrescription({
      ...EMPTY_MANUAL_PRESCRIPTION,
      right: { ...EMPTY_EYE_VALUES, sph: '-1.00', cyl: '-0.50', axis: '' },
      left: { ...EMPTY_EYE_VALUES, sph: '-1.00', noCyl: true },
    });
    expect(missing.valid).toBe(false);
    expect(missing.right.axis).toBeDefined();

    const outOfRange = validateManualPrescription({
      ...EMPTY_MANUAL_PRESCRIPTION,
      right: { ...EMPTY_EYE_VALUES, sph: '-1.00', cyl: '-0.50', axis: '210' },
      left: { ...EMPTY_EYE_VALUES, sph: '-1.00', noCyl: true },
    });
    expect(outOfRange.valid).toBe(false);
    expect(outOfRange.right.axis).toMatch(/0 and 180/);
  });

  it('rejects negative ADD values', () => {
    const res = validateManualPrescription({
      ...EMPTY_MANUAL_PRESCRIPTION,
      right: { ...EMPTY_EYE_VALUES, sph: '+1.00', add: '-1.00', noCyl: true },
      left: { ...EMPTY_EYE_VALUES, sph: '+1.00', noCyl: true },
    });
    expect(res.valid).toBe(false);
    expect(res.right.add).toMatch(/positive/i);
  });

  it('validates binocular and monocular PD ranges', () => {
    const badBino = validateManualPrescription({
      ...EMPTY_MANUAL_PRESCRIPTION,
      right: { ...EMPTY_EYE_VALUES, sph: '0.00', noCyl: true },
      left: { ...EMPTY_EYE_VALUES, sph: '0.00', noCyl: true },
      pdMode: 'binocular',
      pdBinocular: '95',
    });
    expect(badBino.valid).toBe(false);
    expect(badBino.pdBinocular).toBeDefined();

    const goodMono = validateManualPrescription({
      ...EMPTY_MANUAL_PRESCRIPTION,
      right: { ...EMPTY_EYE_VALUES, sph: '0.00', noCyl: true },
      left: { ...EMPTY_EYE_VALUES, sph: '0.00', noCyl: true },
      pdMode: 'monocular',
      pdRight: '31.5',
      pdLeft: '31',
    });
    expect(goodMono.valid).toBe(true);
  });

  it('validates uploaded file type and size limits', () => {
    expect(validatePrescriptionFile({ name: 'rx.jpg', size: 1024, type: 'image/jpeg' })).toBeNull();
    expect(
      validatePrescriptionFile({ name: 'rx.pdf', size: 2048, type: 'application/pdf' })
    ).toBeNull();
    expect(
      validatePrescriptionFile({ name: 'rx.exe', size: 1024, type: 'application/octet-stream' })
    ).toMatch(/unsupported/i);
    expect(
      validatePrescriptionFile({ name: 'big.png', size: 6 * 1024 * 1024, type: 'image/png' })
    ).toMatch(/5 MB/);
  });

  it('formats readable prescription summary for cart display', () => {
    const summary = formatPrescriptionSummary({
      option: 'have-prescription',
      lensType: 'progressive',
      method: 'manual',
      manual: {
        ...EMPTY_MANUAL_PRESCRIPTION,
        right: { ...EMPTY_EYE_VALUES, sph: '-1.50', cyl: '-0.75', axis: '90', add: '+1.50' },
        left: { ...EMPTY_EYE_VALUES, sph: '-1.25', noCyl: true, noAdd: true },
        pdBinocular: '62',
      },
    });
    expect(summary).toContain('Lens: Progressive');
    expect(summary).toContain('OD (R): SPH -1.50, CYL -0.75, AXIS 90°, ADD +1.50');
    expect(summary).toContain('OS (L): SPH -1.25, No CYL, No ADD');
    expect(summary).toContain('PD: 62 mm');
  });

  it('allows frame-only and need-eye-test without requiring prescription values', () => {
    expect(validatePrescriptionConfig({ option: 'frame-only' }).valid).toBe(true);
    expect(validatePrescriptionConfig({ option: 'need-eye-test', lensType: 'single-vision' }).valid).toBe(true);
  });
});
