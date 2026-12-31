/* ─── SHREE SHYAM OPTICS Prescription Domain Types ────────────────── */

export type PrescriptionOption = 'have-prescription' | 'need-eye-test' | 'frame-only';

export type PrescriptionMethod = 'manual' | 'upload';

export type LensType =
  | 'single-vision'
  | 'bifocal'
  | 'progressive'
  | 'blue-light'
  | 'zero-power';

export type PdMode = 'binocular' | 'monocular';

export interface EyePrescriptionValues {
  sph: string;
  cyl: string;
  axis: string;
  add: string;
  noCyl: boolean;
  noAdd: boolean;
}

export interface ManualPrescriptionData {
  right: EyePrescriptionValues;
  left: EyePrescriptionValues;
  pdMode: PdMode;
  pdBinocular: string;
  pdRight: string;
  pdLeft: string;
}

export interface UploadedPrescriptionFile {
  fileName: string;
  fileSizeBytes: number;
  fileType: string;
  previewDataUrl?: string;
}

export interface PrescriptionConfig {
  option: PrescriptionOption;
  lensType?: LensType;
  method?: PrescriptionMethod;
  manual?: ManualPrescriptionData;
  upload?: UploadedPrescriptionFile;
}

export interface LensTypeMeta {
  id: LensType;
  label: string;
  description: string;
}

export const LENS_TYPES: LensTypeMeta[] = [
  {
    id: 'single-vision',
    label: 'Single Vision',
    description: 'One consistent optical power across the lens for distance or near focus.',
  },
  {
    id: 'bifocal',
    label: 'Bifocal',
    description: 'Two distinct viewing zones separated by a visible line for distance and reading.',
  },
  {
    id: 'progressive',
    label: 'Progressive',
    description: 'Smooth multifocal transition without visible lines for distance, intermediate, and near.',
  },
  {
    id: 'blue-light',
    label: 'Blue Light Filter',
    description: 'Tinted or coated option designed for comfortable screen-heavy routines.',
  },
  {
    id: 'zero-power',
    label: 'Zero Power / Plano',
    description: 'Non-prescription optical lenses for style or everyday lens protection without power.',
  },
];

export const EMPTY_EYE_VALUES: EyePrescriptionValues = {
  sph: '',
  cyl: '',
  axis: '',
  add: '',
  noCyl: false,
  noAdd: false,
};

export const EMPTY_MANUAL_PRESCRIPTION: ManualPrescriptionData = {
  right: { ...EMPTY_EYE_VALUES },
  left: { ...EMPTY_EYE_VALUES },
  pdMode: 'binocular',
  pdBinocular: '',
  pdRight: '',
  pdLeft: '',
};

export const MAX_PRESCRIPTION_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_PRESCRIPTION_EXTENSIONS = ['jpg', 'jpeg', 'png', 'pdf'];
export const ALLOWED_PRESCRIPTION_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'application/pdf',
];
