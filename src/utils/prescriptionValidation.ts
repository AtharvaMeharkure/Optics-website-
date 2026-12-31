import {
  ALLOWED_PRESCRIPTION_EXTENSIONS,
  ALLOWED_PRESCRIPTION_MIME_TYPES,
  LENS_TYPES,
  MAX_PRESCRIPTION_FILE_BYTES,
  type EyePrescriptionValues,
  type LensType,
  type ManualPrescriptionData,
  type PrescriptionConfig,
} from '../types/prescription';

export interface EyeErrors {
  sph?: string;
  cyl?: string;
  axis?: string;
  add?: string;
}

export interface PrescriptionValidationResult {
  valid: boolean;
  right: EyeErrors;
  left: EyeErrors;
  pdBinocular?: string;
  pdRight?: string;
  pdLeft?: string;
  upload?: string;
  general?: string;
}

function isQuarterStep(val: number): boolean {
  return Math.abs(Math.round(val * 4) - val * 4) < 1e-6;
}

function isHalfStep(val: number): boolean {
  return Math.abs(Math.round(val * 2) - val * 2) < 1e-6;
}

function parseStrictNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!/^[+-]?\d+(\.\d+)?$/.test(trimmed)) return null;
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : null;
}

export function validateEye(eye: EyePrescriptionValues, eyeLabel: string): EyeErrors {
  const errors: EyeErrors = {};

  // SPH: supports positive and negative in 0.25 increments
  const sphRaw = eye.sph.trim();
  if (!sphRaw) {
    errors.sph = `Enter SPH for ${eyeLabel} (e.g. -1.50, 0.00, or +1.25).`;
  } else {
    const sphVal = parseStrictNumber(sphRaw);
    if (sphVal === null) {
      errors.sph = 'Enter a valid number (e.g. -2.25 or +1.00).';
    } else if (sphVal < -20 || sphVal > 20) {
      errors.sph = 'SPH must be between -20.00 and +20.00.';
    } else if (!isQuarterStep(sphVal)) {
      errors.sph = 'SPH must be in 0.25 increments (e.g. -1.25, -1.50).';
    }
  }

  // CYL: optional when noCyl is checked; otherwise supports +/- in 0.25 increments
  if (!eye.noCyl && eye.cyl.trim()) {
    const cylVal = parseStrictNumber(eye.cyl);
    if (cylVal === null) {
      errors.cyl = 'Enter a valid number (e.g. -0.75 or +0.50).';
    } else if (cylVal < -6 || cylVal > 6) {
      errors.cyl = 'CYL must be between -6.00 and +6.00.';
    } else if (!isQuarterStep(cylVal)) {
      errors.cyl = 'CYL must be in 0.25 increments.';
    } else if (cylVal !== 0) {
      // AXIS required when non-zero CYL is supplied
      const axisRaw = eye.axis.trim();
      if (!axisRaw) {
        errors.axis = `AXIS (0–180) is required when CYL is entered for ${eyeLabel}.`;
      } else if (!/^\d+$/.test(axisRaw)) {
        errors.axis = 'AXIS must be a whole number from 0 to 180.';
      } else {
        const axisVal = Number(axisRaw);
        if (axisVal < 0 || axisVal > 180) {
          errors.axis = 'AXIS must be between 0 and 180 degrees.';
        }
      }
    }
  } else if (!eye.noCyl && eye.axis.trim()) {
    const axisRaw = eye.axis.trim();
    if (!/^\d+$/.test(axisRaw)) {
      errors.axis = 'AXIS must be a whole number from 0 to 180.';
    } else {
      const axisVal = Number(axisRaw);
      if (axisVal < 0 || axisVal > 180) {
        errors.axis = 'AXIS must be between 0 and 180 degrees.';
      }
    }
  }

  // ADD: optional when noAdd is checked; supports positive values in 0.25 increments
  if (!eye.noAdd && eye.add.trim()) {
    const addVal = parseStrictNumber(eye.add);
    if (addVal === null) {
      errors.add = 'Enter a valid positive number (e.g. +1.50).';
    } else if (addVal <= 0 || addVal > 4) {
      errors.add = 'ADD must be positive, between +0.25 and +4.00.';
    } else if (!isQuarterStep(addVal)) {
      errors.add = 'ADD must be in 0.25 increments.';
    }
  }

  return errors;
}

export function validateManualPrescription(
  manual: ManualPrescriptionData
): PrescriptionValidationResult {
  const right = validateEye(manual.right, 'Right Eye (OD)');
  const left = validateEye(manual.left, 'Left Eye (OS)');
  let pdBinocular: string | undefined;
  let pdRight: string | undefined;
  let pdLeft: string | undefined;

  if (manual.pdMode === 'binocular') {
    const raw = manual.pdBinocular.trim();
    if (raw) {
      const val = parseStrictNumber(raw);
      if (val === null) {
        pdBinocular = 'Enter a valid PD in mm (e.g. 62 or 62.5).';
      } else if (val < 45 || val > 80) {
        pdBinocular = 'Binocular PD must be between 45 mm and 80 mm.';
      } else if (!isHalfStep(val)) {
        pdBinocular = 'PD should be in 0.5 mm increments.';
      }
    }
  } else {
    const rRaw = manual.pdRight.trim();
    if (rRaw) {
      const val = parseStrictNumber(rRaw);
      if (val === null) {
        pdRight = 'Enter a valid Right PD in mm (e.g. 31.5).';
      } else if (val < 22 || val > 40) {
        pdRight = 'Right PD must be between 22 mm and 40 mm.';
      } else if (!isHalfStep(val)) {
        pdRight = 'PD should be in 0.5 mm increments.';
      }
    }
    const lRaw = manual.pdLeft.trim();
    if (lRaw) {
      const val = parseStrictNumber(lRaw);
      if (val === null) {
        pdLeft = 'Enter a valid Left PD in mm (e.g. 31.0).';
      } else if (val < 22 || val > 40) {
        pdLeft = 'Left PD must be between 22 mm and 40 mm.';
      } else if (!isHalfStep(val)) {
        pdLeft = 'PD should be in 0.5 mm increments.';
      }
    }
  }

  const hasError =
    Object.keys(right).length > 0 ||
    Object.keys(left).length > 0 ||
    Boolean(pdBinocular) ||
    Boolean(pdRight) ||
    Boolean(pdLeft);

  return { valid: !hasError, right, left, pdBinocular, pdRight, pdLeft };
}

export function validatePrescriptionFile(file: {
  name: string;
  size: number;
  type: string;
}): string | null {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const typeOk =
    ALLOWED_PRESCRIPTION_MIME_TYPES.includes(file.type.toLowerCase()) ||
    ALLOWED_PRESCRIPTION_EXTENSIONS.includes(ext);

  if (!typeOk) {
    return 'Unsupported file type. Please upload a JPG, JPEG, PNG, or PDF file.';
  }
  if (file.size <= 0) {
    return 'The selected file appears to be empty.';
  }
  if (file.size > MAX_PRESCRIPTION_FILE_BYTES) {
    return 'File is too large. Maximum allowed size is 5 MB.';
  }
  return null;
}

export function validatePrescriptionConfig(
  config: PrescriptionConfig
): PrescriptionValidationResult {
  if (config.option === 'frame-only' || config.option === 'need-eye-test') {
    return { valid: true, right: {}, left: {} };
  }

  if (config.method === 'upload') {
    if (!config.upload) {
      return {
        valid: false,
        right: {},
        left: {},
        upload: 'Please upload your prescription file (JPG, PNG, or PDF), or switch to manual entry.',
      };
    }
    return { valid: true, right: {}, left: {} };
  }

  if (!config.manual) {
    return {
      valid: false,
      right: {},
      left: {},
      general: 'Please complete the manual prescription fields.',
    };
  }

  return validateManualPrescription(config.manual);
}

export function getLensTypeLabel(id?: LensType): string | null {
  if (!id) return null;
  return LENS_TYPES.find((l) => l.id === id)?.label ?? null;
}

/**
 * Generates a deterministic signature so different prescriptions on the same
 * frame + colour always become distinct cart line items.
 */
export function buildPrescriptionSignature(config?: PrescriptionConfig): string {
  if (!config) return 'std';
  if (config.option === 'frame-only') return 'frame-only';
  if (config.option === 'need-eye-test') return `eye-test:${config.lensType ?? 'none'}`;

  const lens = config.lensType ?? 'single-vision';
  if (config.method === 'upload') {
    const f = config.upload;
    return `upload:${lens}:${f?.fileName ?? 'none'}:${f?.fileSizeBytes ?? 0}`;
  }

  const m = config.manual;
  if (!m) return `manual:${lens}:empty`;
  const fmtEye = (e: EyePrescriptionValues) =>
    `${e.sph.trim()}|${e.noCyl ? 'NC' : e.cyl.trim()}|${e.noCyl ? '' : e.axis.trim()}|${
      e.noAdd ? 'NA' : e.add.trim()
    }`;
  const pdPart =
    m.pdMode === 'binocular'
      ? `B:${m.pdBinocular.trim()}`
      : `M:${m.pdRight.trim()}/${m.pdLeft.trim()}`;
  return `manual:${lens}:R(${fmtEye(m.right)}):L(${fmtEye(m.left)}):${pdPart}`;
}

export function buildCartLineId(
  productId: string,
  colorName: string,
  prescription?: PrescriptionConfig
): string {
  return `${productId}__${colorName}__${buildPrescriptionSignature(prescription)}`;
}

export function formatPrescriptionSummary(config?: PrescriptionConfig): string[] {
  if (!config) return [];
  const lines: string[] = [];

  if (config.option === 'frame-only') {
    lines.push('Option: Frame only (no prescription lenses)');
    return lines;
  }

  if (config.option === 'need-eye-test') {
    lines.push('Option: Eye test needed');
    const lensLabel = getLensTypeLabel(config.lensType);
    if (lensLabel) lines.push(`Preferred lens: ${lensLabel}`);
    return lines;
  }

  const lensLabel = getLensTypeLabel(config.lensType);
  if (lensLabel) lines.push(`Lens: ${lensLabel}`);

  if (config.method === 'upload' && config.upload) {
    lines.push(`Uploaded Rx: ${config.upload.fileName}`);
    lines.push('Verification pending (unverified image)');
    return lines;
  }

  if (config.method === 'manual' && config.manual) {
    const fmtEye = (e: EyePrescriptionValues) => {
      const parts = [`SPH ${e.sph.trim()}`];
      if (e.noCyl) parts.push('No CYL');
      else if (e.cyl.trim()) parts.push(`CYL ${e.cyl.trim()}`);
      if (!e.noCyl && e.axis.trim()) parts.push(`AXIS ${e.axis.trim()}°`);
      if (e.noAdd) parts.push('No ADD');
      else if (e.add.trim()) parts.push(`ADD ${e.add.trim()}`);
      return parts.join(', ');
    };
    lines.push(`OD (R): ${fmtEye(config.manual.right)}`);
    lines.push(`OS (L): ${fmtEye(config.manual.left)}`);
    if (config.manual.pdMode === 'binocular' && config.manual.pdBinocular.trim()) {
      lines.push(`PD: ${config.manual.pdBinocular.trim()} mm`);
    } else if (
      config.manual.pdMode === 'monocular' &&
      (config.manual.pdRight.trim() || config.manual.pdLeft.trim())
    ) {
      lines.push(
        `PD: R ${config.manual.pdRight.trim() || '—'} / L ${config.manual.pdLeft.trim() || '—'} mm`
      );
    }
  }

  return lines;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
