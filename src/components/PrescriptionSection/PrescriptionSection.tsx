import { useRef, useState } from 'react';
import {
  EMPTY_EYE_VALUES,
  EMPTY_MANUAL_PRESCRIPTION,
  LENS_TYPES,
  type EyePrescriptionValues,
  type LensType,
  type ManualPrescriptionData,
  type PrescriptionConfig,
  type PrescriptionMethod,
  type PrescriptionOption,
} from '../../types/prescription';
import {
  formatFileSize,
  validatePrescriptionFile,
  type PrescriptionValidationResult,
} from '../../utils/prescriptionValidation';
import { ShieldIcon } from '../Icons/Icons';
import styles from './PrescriptionSection.module.css';

interface PrescriptionSectionProps {
  value: PrescriptionConfig;
  errors: PrescriptionValidationResult | null;
  onChange: (next: PrescriptionConfig) => void;
  onContactClick: () => void;
}

export function PrescriptionSection({
  value,
  errors,
  onChange,
  onContactClick,
}: PrescriptionSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const manual: ManualPrescriptionData = value.manual ?? EMPTY_MANUAL_PRESCRIPTION;

  const setOption = (option: PrescriptionOption) => {
    setUploadError(null);
    onChange({
      ...value,
      option,
      lensType: option === 'frame-only' ? undefined : value.lensType ?? 'single-vision',
      method: option === 'have-prescription' ? value.method ?? 'manual' : undefined,
      manual: option === 'have-prescription' ? value.manual ?? EMPTY_MANUAL_PRESCRIPTION : value.manual,
    });
  };

  const setLensType = (lensType: LensType) => {
    onChange({ ...value, lensType });
  };

  const setMethod = (method: PrescriptionMethod) => {
    setUploadError(null);
    onChange({
      ...value,
      method,
      manual: method === 'manual' ? value.manual ?? EMPTY_MANUAL_PRESCRIPTION : value.manual,
    });
  };

  const updateEye = (
    side: 'right' | 'left',
    patch: Partial<EyePrescriptionValues>
  ) => {
    const current = manual[side] ?? EMPTY_EYE_VALUES;
    const nextEye: EyePrescriptionValues = { ...current, ...patch };
    if (patch.noCyl === true) {
      nextEye.cyl = '';
      nextEye.axis = '';
    }
    if (patch.noAdd === true) {
      nextEye.add = '';
    }
    onChange({
      ...value,
      manual: {
        ...manual,
        [side]: nextEye,
      },
    });
  };

  const updatePd = (patch: Partial<Pick<ManualPrescriptionData, 'pdMode' | 'pdBinocular' | 'pdRight' | 'pdLeft'>>) => {
    onChange({
      ...value,
      manual: {
        ...manual,
        ...patch,
      },
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationErr = validatePrescriptionFile(file);
    if (validationErr) {
      setUploadError(validationErr);
      e.target.value = '';
      return;
    }

    setUploadError(null);
    const isImage = file.type.startsWith('image/');

    if (isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        onChange({
          ...value,
          method: 'upload',
          upload: {
            fileName: file.name,
            fileSizeBytes: file.size,
            fileType: file.type || 'image/jpeg',
            previewDataUrl: typeof reader.result === 'string' ? reader.result : undefined,
          },
        });
      };
      reader.onerror = () => {
        onChange({
          ...value,
          method: 'upload',
          upload: {
            fileName: file.name,
            fileSizeBytes: file.size,
            fileType: file.type || 'image/jpeg',
          },
        });
      };
      reader.readAsDataURL(file);
    } else {
      onChange({
        ...value,
        method: 'upload',
        upload: {
          fileName: file.name,
          fileSizeBytes: file.size,
          fileType: file.type || 'application/pdf',
        },
      });
    }
  };

  const handleRemoveFile = () => {
    setUploadError(null);
    onChange({ ...value, upload: undefined });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  const renderEyeFieldError = (msg?: string) =>
    msg ? (
      <span className={styles.fieldError} role="alert">
        {msg}
      </span>
    ) : null;

  const isPdf = value.upload?.fileType === 'application/pdf' || value.upload?.fileName.toLowerCase().endsWith('.pdf');

  return (
    <section className={styles.container} aria-labelledby="rx-heading">
      <div className={styles.header}>
        <h2 id="rx-heading" className={styles.title}>
          Enter Your Prescription
        </h2>
        <p className={styles.subtitle}>
          Provide your latest eye prescription to customize your lenses.
        </p>
      </div>

      {/* ── Step 1: Three Prescription Options ── */}
      <fieldset className={styles.fieldset}>
        <legend className={styles.stepLegend}>1. Prescription Option</legend>
        <div className={styles.optionGrid}>
          <label
            className={`${styles.optionCard} ${
              value.option === 'have-prescription' ? styles.optionCardActive : ''
            }`}
          >
            <input
              type="radio"
              name="rx-option"
              value="have-prescription"
              checked={value.option === 'have-prescription'}
              onChange={() => setOption('have-prescription')}
              className={styles.radioInput}
            />
            <span className={styles.optionTitle}>I have my prescription.</span>
            <span className={styles.optionDesc}>Enter powers manually or upload a copy.</span>
          </label>

          <label
            className={`${styles.optionCard} ${
              value.option === 'need-eye-test' ? styles.optionCardActive : ''
            }`}
          >
            <input
              type="radio"
              name="rx-option"
              value="need-eye-test"
              checked={value.option === 'need-eye-test'}
              onChange={() => setOption('need-eye-test')}
              className={styles.radioInput}
            />
            <span className={styles.optionTitle}>I need an eye test.</span>
            <span className={styles.optionDesc}>Get assistance before ordering lenses.</span>
          </label>

          <label
            className={`${styles.optionCard} ${
              value.option === 'frame-only' ? styles.optionCardActive : ''
            }`}
          >
            <input
              type="radio"
              name="rx-option"
              value="frame-only"
              checked={value.option === 'frame-only'}
              onChange={() => setOption('frame-only')}
              className={styles.radioInput}
            />
            <span className={styles.optionTitle}>I want frames without prescription lenses.</span>
            <span className={styles.optionDesc}>Delivered as frame-only (non-prescription).</span>
          </label>
        </div>
      </fieldset>

      {/* Honest message when customer needs an eye test */}
      {value.option === 'need-eye-test' && (
        <div className={styles.infoPanel} role="status">
          <p className={styles.infoTitle}>Professional Eye Exam Recommended</p>
          <p className={styles.infoText}>
            Online appointment booking is not currently enabled on this preview storefront. Please
            consult a qualified optometrist or reach out to SHREE SHYAM OPTICS through our contact
            page for guidance before finalizing prescription lenses.
          </p>
          <button type="button" className="btn-secondary" onClick={onContactClick}>
            Contact Us for Guidance
          </button>
        </div>
      )}

      {/* ── Step 2: Lens Type Selection (hidden for frame-only) ── */}
      {value.option !== 'frame-only' && (
        <fieldset className={styles.fieldset}>
          <legend className={styles.stepLegend}>2. Select Lens Type</legend>
          <div className={styles.lensGrid}>
            {LENS_TYPES.map((lens) => {
              const selected = (value.lensType ?? 'single-vision') === lens.id;
              return (
                <label
                  key={lens.id}
                  className={`${styles.lensCard} ${selected ? styles.lensCardActive : ''}`}
                >
                  <input
                    type="radio"
                    name="rx-lens-type"
                    value={lens.id}
                    checked={selected}
                    onChange={() => setLensType(lens.id)}
                    className={styles.radioInput}
                  />
                  <span className={styles.lensLabel}>{lens.label}</span>
                  <span className={styles.lensDesc}>{lens.description}</span>
                </label>
              );
            })}
          </div>
          <p className={styles.subtleNote}>
            Note: Not every lens type is suitable for every prescription. Please confirm lens
            compatibility with a qualified eye-care professional.
          </p>
        </fieldset>
      )}

      {/* ── Step 3: Manual Entry OR Upload ── */}
      {value.option === 'have-prescription' && (
        <div className={styles.entryBlock}>
          <div className={styles.stepLegend}>3. Provide Prescription Details</div>

          <div className={styles.methodTabs} role="tablist" aria-label="Prescription entry method">
            <button
              type="button"
              role="tab"
              aria-selected={(value.method ?? 'manual') === 'manual'}
              className={`${styles.methodTab} ${
                (value.method ?? 'manual') === 'manual' ? styles.methodTabActive : ''
              }`}
              onClick={() => setMethod('manual')}
            >
              Enter Manually
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={value.method === 'upload'}
              className={`${styles.methodTab} ${
                value.method === 'upload' ? styles.methodTabActive : ''
              }`}
              onClick={() => setMethod('upload')}
            >
              Upload Prescription (JPG, PNG, PDF)
            </button>
          </div>

          {/* ── Manual Entry Form ── */}
          {(value.method ?? 'manual') === 'manual' && (
            <div className={styles.manualWrap}>
              <div className={styles.odOsLegend}>
                <span>
                  <strong>OD</strong> = Right Eye
                </span>
                <span>
                  <strong>OS</strong> = Left Eye
                </span>
                <span>Values in 0.25 steps where applicable</span>
              </div>

              {/* Desktop Optical Table */}
              <div className={styles.desktopTableWrap}>
                <table className={styles.rxTable}>
                  <thead>
                    <tr>
                      <th scope="col">Parameter</th>
                      <th scope="col">Right Eye (OD)</th>
                      <th scope="col">Left Eye (OS)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* SPH */}
                    <tr>
                      <th scope="row">
                        <span className={styles.paramName}>SPH (Sphere)</span>
                        <span className={styles.paramHint}>Required · +/- e.g. -1.50</span>
                      </th>
                      <td>
                        <label htmlFor="rx-od-sph" className="sr-only">
                          Right Eye (OD) SPH
                        </label>
                        <input
                          id="rx-od-sph"
                          type="text"
                          inputMode="decimal"
                          placeholder="-1.50 / 0.00 / +1.25"
                          value={manual.right.sph}
                          onChange={(e) => updateEye('right', { sph: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.right.sph ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.right.sph)}
                        />
                        {renderEyeFieldError(errors?.right.sph)}
                      </td>
                      <td>
                        <label htmlFor="rx-os-sph" className="sr-only">
                          Left Eye (OS) SPH
                        </label>
                        <input
                          id="rx-os-sph"
                          type="text"
                          inputMode="decimal"
                          placeholder="-1.50 / 0.00 / +1.25"
                          value={manual.left.sph}
                          onChange={(e) => updateEye('left', { sph: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.left.sph ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.left.sph)}
                        />
                        {renderEyeFieldError(errors?.left.sph)}
                      </td>
                    </tr>

                    {/* CYL */}
                    <tr>
                      <th scope="row">
                        <span className={styles.paramName}>CYL (Cylinder)</span>
                        <span className={styles.paramHint}>Optional · +/- e.g. -0.75</span>
                      </th>
                      <td>
                        <label htmlFor="rx-od-cyl" className="sr-only">
                          Right Eye (OD) CYL
                        </label>
                        <input
                          id="rx-od-cyl"
                          type="text"
                          inputMode="decimal"
                          placeholder="-0.75"
                          disabled={manual.right.noCyl}
                          value={manual.right.cyl}
                          onChange={(e) => updateEye('right', { cyl: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.right.cyl ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.right.cyl)}
                        />
                        <label className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={manual.right.noCyl}
                            onChange={(e) => updateEye('right', { noCyl: e.target.checked })}
                          />
                          <span>No CYL</span>
                        </label>
                        {renderEyeFieldError(errors?.right.cyl)}
                      </td>
                      <td>
                        <label htmlFor="rx-os-cyl" className="sr-only">
                          Left Eye (OS) CYL
                        </label>
                        <input
                          id="rx-os-cyl"
                          type="text"
                          inputMode="decimal"
                          placeholder="-0.50"
                          disabled={manual.left.noCyl}
                          value={manual.left.cyl}
                          onChange={(e) => updateEye('left', { cyl: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.left.cyl ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.left.cyl)}
                        />
                        <label className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={manual.left.noCyl}
                            onChange={(e) => updateEye('left', { noCyl: e.target.checked })}
                          />
                          <span>No CYL</span>
                        </label>
                        {renderEyeFieldError(errors?.left.cyl)}
                      </td>
                    </tr>

                    {/* AXIS */}
                    <tr>
                      <th scope="row">
                        <span className={styles.paramName}>AXIS (Degrees)</span>
                        <span className={styles.paramHint}>0–180 · Required if CYL entered</span>
                      </th>
                      <td>
                        <label htmlFor="rx-od-axis" className="sr-only">
                          Right Eye (OD) AXIS
                        </label>
                        <input
                          id="rx-od-axis"
                          type="text"
                          inputMode="numeric"
                          placeholder="0 – 180 (e.g. 90)"
                          disabled={manual.right.noCyl}
                          value={manual.right.axis}
                          onChange={(e) => updateEye('right', { axis: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.right.axis ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.right.axis)}
                        />
                        {renderEyeFieldError(errors?.right.axis)}
                      </td>
                      <td>
                        <label htmlFor="rx-os-axis" className="sr-only">
                          Left Eye (OS) AXIS
                        </label>
                        <input
                          id="rx-os-axis"
                          type="text"
                          inputMode="numeric"
                          placeholder="0 – 180 (e.g. 180)"
                          disabled={manual.left.noCyl}
                          value={manual.left.axis}
                          onChange={(e) => updateEye('left', { axis: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.left.axis ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.left.axis)}
                        />
                        {renderEyeFieldError(errors?.left.axis)}
                      </td>
                    </tr>

                    {/* ADD */}
                    <tr>
                      <th scope="row">
                        <span className={styles.paramName}>ADD (Near Addition)</span>
                        <span className={styles.paramHint}>Optional · Positive e.g. +1.50</span>
                      </th>
                      <td>
                        <label htmlFor="rx-od-add" className="sr-only">
                          Right Eye (OD) ADD
                        </label>
                        <input
                          id="rx-od-add"
                          type="text"
                          inputMode="decimal"
                          placeholder="+1.50"
                          disabled={manual.right.noAdd}
                          value={manual.right.add}
                          onChange={(e) => updateEye('right', { add: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.right.add ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.right.add)}
                        />
                        <label className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={manual.right.noAdd}
                            onChange={(e) => updateEye('right', { noAdd: e.target.checked })}
                          />
                          <span>No ADD</span>
                        </label>
                        {renderEyeFieldError(errors?.right.add)}
                      </td>
                      <td>
                        <label htmlFor="rx-os-add" className="sr-only">
                          Left Eye (OS) ADD
                        </label>
                        <input
                          id="rx-os-add"
                          type="text"
                          inputMode="decimal"
                          placeholder="+1.50"
                          disabled={manual.left.noAdd}
                          value={manual.left.add}
                          onChange={(e) => updateEye('left', { add: e.target.value })}
                          className={`${styles.input} tabular ${
                            errors?.left.add ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(errors?.left.add)}
                        />
                        <label className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={manual.left.noAdd}
                            onChange={(e) => updateEye('left', { noAdd: e.target.checked })}
                          />
                          <span>No ADD</span>
                        </label>
                        {renderEyeFieldError(errors?.left.add)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile Two Eye Cards (no horizontal scroll!) */}
              <div className={styles.mobileEyeCards}>
                {(['right', 'left'] as const).map((side) => {
                  const eye = manual[side];
                  const eyeErr = errors?.[side];
                  const title = side === 'right' ? 'Right Eye (OD)' : 'Left Eye (OS)';
                  const prefix = side === 'right' ? 'm-od' : 'm-os';

                  return (
                    <div key={side} className={styles.eyeCard}>
                      <h3 className={styles.eyeCardTitle}>{title}</h3>
                      <div className={styles.mobileField}>
                        <label htmlFor={`${prefix}-sph`}>SPH (Sphere) * — e.g. -1.50 / +1.25</label>
                        <input
                          id={`${prefix}-sph`}
                          type="text"
                          inputMode="decimal"
                          placeholder="-1.50"
                          value={eye.sph}
                          onChange={(e) => updateEye(side, { sph: e.target.value })}
                          className={`${styles.input} tabular ${
                            eyeErr?.sph ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(eyeErr?.sph)}
                        />
                        {renderEyeFieldError(eyeErr?.sph)}
                      </div>

                      <div className={styles.mobileField}>
                        <label htmlFor={`${prefix}-cyl`}>CYL (Cylinder) — Optional</label>
                        <input
                          id={`${prefix}-cyl`}
                          type="text"
                          inputMode="decimal"
                          placeholder="-0.75"
                          disabled={eye.noCyl}
                          value={eye.cyl}
                          onChange={(e) => updateEye(side, { cyl: e.target.value })}
                          className={`${styles.input} tabular ${
                            eyeErr?.cyl ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(eyeErr?.cyl)}
                        />
                        <label className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={eye.noCyl}
                            onChange={(e) => updateEye(side, { noCyl: e.target.checked })}
                          />
                          <span>No CYL</span>
                        </label>
                        {renderEyeFieldError(eyeErr?.cyl)}
                      </div>

                      <div className={styles.mobileField}>
                        <label htmlFor={`${prefix}-axis`}>AXIS (0–180°)</label>
                        <input
                          id={`${prefix}-axis`}
                          type="text"
                          inputMode="numeric"
                          placeholder="e.g. 90"
                          disabled={eye.noCyl}
                          value={eye.axis}
                          onChange={(e) => updateEye(side, { axis: e.target.value })}
                          className={`${styles.input} tabular ${
                            eyeErr?.axis ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(eyeErr?.axis)}
                        />
                        {renderEyeFieldError(eyeErr?.axis)}
                      </div>

                      <div className={styles.mobileField}>
                        <label htmlFor={`${prefix}-add`}>ADD (Near Addition) — Optional</label>
                        <input
                          id={`${prefix}-add`}
                          type="text"
                          inputMode="decimal"
                          placeholder="+1.50"
                          disabled={eye.noAdd}
                          value={eye.add}
                          onChange={(e) => updateEye(side, { add: e.target.value })}
                          className={`${styles.input} tabular ${
                            eyeErr?.add ? styles.inputError : ''
                          }`}
                          aria-invalid={Boolean(eyeErr?.add)}
                        />
                        <label className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={eye.noAdd}
                            onChange={(e) => updateEye(side, { noAdd: e.target.checked })}
                          />
                          <span>No ADD</span>
                        </label>
                        {renderEyeFieldError(eyeErr?.add)}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* PD (Pupillary Distance) — Binocular or Separate Right/Left */}
              <div className={styles.pdBox}>
                <div className={styles.pdHead}>
                  <div>
                    <span className={styles.paramName}>PD (Pupillary Distance)</span>
                    <span className={styles.paramHint}>Optional · Measured in millimetres (mm)</span>
                  </div>
                  <div className={styles.pdToggle} role="group" aria-label="PD measurement format">
                    <button
                      type="button"
                      className={`${styles.pdToggleBtn} ${
                        manual.pdMode === 'binocular' ? styles.pdToggleActive : ''
                      }`}
                      onClick={() => updatePd({ pdMode: 'binocular' })}
                    >
                      Single PD
                    </button>
                    <button
                      type="button"
                      className={`${styles.pdToggleBtn} ${
                        manual.pdMode === 'monocular' ? styles.pdToggleActive : ''
                      }`}
                      onClick={() => updatePd({ pdMode: 'monocular' })}
                    >
                      Separate OD / OS
                    </button>
                  </div>
                </div>

                {manual.pdMode === 'binocular' ? (
                  <div className={styles.pdSingle}>
                    <label htmlFor="rx-pd-bino" className="sr-only">
                      Binocular Pupillary Distance (mm)
                    </label>
                    <input
                      id="rx-pd-bino"
                      type="text"
                      inputMode="decimal"
                      placeholder="45 – 80 mm (e.g. 62 or 62.5)"
                      value={manual.pdBinocular}
                      onChange={(e) => updatePd({ pdBinocular: e.target.value })}
                      className={`${styles.input} tabular ${
                        errors?.pdBinocular ? styles.inputError : ''
                      }`}
                      aria-invalid={Boolean(errors?.pdBinocular)}
                    />
                    {renderEyeFieldError(errors?.pdBinocular)}
                  </div>
                ) : (
                  <div className={styles.pdSplit}>
                    <div>
                      <label htmlFor="rx-pd-r" className={styles.miniLabel}>
                        Right Eye (OD) PD (mm)
                      </label>
                      <input
                        id="rx-pd-r"
                        type="text"
                        inputMode="decimal"
                        placeholder="22 – 40 (e.g. 31.5)"
                        value={manual.pdRight}
                        onChange={(e) => updatePd({ pdRight: e.target.value })}
                        className={`${styles.input} tabular ${
                          errors?.pdRight ? styles.inputError : ''
                        }`}
                        aria-invalid={Boolean(errors?.pdRight)}
                      />
                      {renderEyeFieldError(errors?.pdRight)}
                    </div>
                    <div>
                      <label htmlFor="rx-pd-l" className={styles.miniLabel}>
                        Left Eye (OS) PD (mm)
                      </label>
                      <input
                        id="rx-pd-l"
                        type="text"
                        inputMode="decimal"
                        placeholder="22 – 40 (e.g. 31.0)"
                        value={manual.pdLeft}
                        onChange={(e) => updatePd({ pdLeft: e.target.value })}
                        className={`${styles.input} tabular ${
                          errors?.pdLeft ? styles.inputError : ''
                        }`}
                        aria-invalid={Boolean(errors?.pdLeft)}
                      />
                      {renderEyeFieldError(errors?.pdLeft)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Prescription Upload Panel ── */}
          {value.method === 'upload' && (
            <div className={styles.uploadWrap}>
              <input
                ref={fileInputRef}
                id="rx-file-upload"
                type="file"
                accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                className="sr-only"
                onChange={handleFileChange}
              />

              {!value.upload ? (
                <div className={styles.dropZone}>
                  <p className={styles.dropTitle}>Upload a clear photo or PDF of your prescription</p>
                  <p className={styles.dropHint}>Accepted formats: JPG, JPEG, PNG, PDF · Max 5 MB</p>
                  <button type="button" className="btn-secondary" onClick={triggerFilePicker}>
                    Choose File
                  </button>
                </div>
              ) : (
                <div className={styles.uploadedCard}>
                  {value.upload.previewDataUrl && !isPdf ? (
                    <img
                      src={value.upload.previewDataUrl}
                      alt={`Uploaded prescription preview: ${value.upload.fileName}`}
                      className={styles.previewImg}
                    />
                  ) : (
                    <div className={styles.pdfBadge} aria-hidden="true">
                      PDF
                    </div>
                  )}
                  <div className={styles.uploadedMeta}>
                    <span className={styles.uploadedName}>{value.upload.fileName}</span>
                    <span className={styles.uploadedSize}>
                      {formatFileSize(value.upload.fileSizeBytes)} · Unverified upload (review required)
                    </span>
                    <div className={styles.uploadedActions}>
                      <button type="button" className={styles.linkBtn} onClick={triggerFilePicker}>
                        Replace file
                      </button>
                      <button type="button" className={styles.removeBtn} onClick={handleRemoveFile}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {(uploadError || errors?.upload) && (
                <p className={styles.fieldError} role="alert">
                  {uploadError ?? errors?.upload}
                </p>
              )}

              <p className={styles.subtleNote}>
                Uploaded files are <strong>not</strong> automatically read or verified. A qualified
                optician must confirm prescription values before lenses are manufactured.
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── Safety & Privacy Reminder ── */}
      <div className={styles.safetyBox}>
        <ShieldIcon className={styles.safetyIcon} />
        <p>
          <strong>Important:</strong> Enter values <strong>exactly</strong> as written on your
          latest eye prescription. This tool does not diagnose, calculate, or modify prescriptions.
          If anything is unclear, please consult your optometrist. Prescription details are treated
          as sensitive customer data (stored locally in your browser in this preview).
        </p>
      </div>

      {/* ── Collapsible Help Section ── */}
      <details className={styles.helpDetails}>
        <summary className={styles.helpSummary}>How to read your prescription?</summary>
        <div className={styles.helpBody}>
          <dl className={styles.helpList}>
            <div>
              <dt>OD &amp; OS</dt>
              <dd>OD refers to your Right Eye (Oculus Dexter). OS refers to your Left Eye (Oculus Sinister).</dd>
            </div>
            <div>
              <dt>SPH (Sphere)</dt>
              <dd>Indicates lens power needed for distance or near clarity. Negative (-) and positive (+) signs matter — enter the sign exactly as printed.</dd>
            </div>
            <div>
              <dt>CYL (Cylinder)</dt>
              <dd>Used when astigmatism correction is prescribed. Select &ldquo;No CYL&rdquo; if blank or marked &ldquo;DS&rdquo; on your sheet.</dd>
            </div>
            <div>
              <dt>AXIS</dt>
              <dd>A whole-number angle from 0° to 180° paired with CYL to show lens orientation.</dd>
            </div>
            <div>
              <dt>ADD (Addition)</dt>
              <dd>Optional positive near-focus power typically written for bifocal or progressive lenses.</dd>
            </div>
            <div>
              <dt>PD (Pupillary Distance)</dt>
              <dd>The distance in millimetres between the centres of your pupils, listed as a single number (e.g. 62 mm) or separate right/left values (e.g. 31 / 31 mm).</dd>
            </div>
          </dl>
        </div>
      </details>
    </section>
  );
}
