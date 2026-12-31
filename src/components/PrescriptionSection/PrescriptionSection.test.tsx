import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  EMPTY_MANUAL_PRESCRIPTION,
  type PrescriptionConfig,
} from '../../types/prescription';
import { PrescriptionSection } from './PrescriptionSection';

function Harness({ onContactClick = vi.fn() }: { onContactClick?: () => void }) {
  const [value, setValue] = useState<PrescriptionConfig>({
    option: 'have-prescription',
    lensType: 'single-vision',
    method: 'manual',
    manual: EMPTY_MANUAL_PRESCRIPTION,
  });
  return (
    <PrescriptionSection
      value={value}
      errors={null}
      onChange={setValue}
      onContactClick={onContactClick}
    />
  );
}

describe('PrescriptionSection', () => {
  it('renders heading, options, lens types, and help section', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    expect(screen.getByRole('heading', { name: /enter your prescription/i })).toBeInTheDocument();
    expect(screen.getByText(/i have my prescription/i)).toBeInTheDocument();
    expect(screen.getByText(/i need an eye test/i)).toBeInTheDocument();
    expect(screen.getByText(/i want frames without prescription lenses/i)).toBeInTheDocument();
    expect(screen.getByText('Single Vision')).toBeInTheDocument();
    expect(screen.getByText('Progressive')).toBeInTheDocument();

    // Expand help details
    await user.click(screen.getByText(/how to read your prescription\?/i));
    expect(screen.getByText(/oculus dexter/i)).toBeInTheDocument();
  });

  it('shows honest eye test notice and triggers contact CTA', async () => {
    const user = userEvent.setup();
    const onContactClick = vi.fn();
    render(<Harness onContactClick={onContactClick} />);

    await user.click(screen.getByLabelText(/i need an eye test/i));
    expect(screen.getByText(/online appointment booking is not currently enabled/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /contact us for guidance/i }));
    expect(onContactClick).toHaveBeenCalledTimes(1);
  });

  it('handles prescription PDF upload, replacement, and removal', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    await user.click(screen.getByRole('tab', { name: /upload prescription/i }));
    const fileInput = document.getElementById('rx-file-upload') as HTMLInputElement;

    const first = new File(['dummy-pdf'], 'latest-rx.pdf', { type: 'application/pdf' });
    await user.upload(fileInput, first);
    expect(await screen.findByText('latest-rx.pdf')).toBeInTheDocument();

    // Replace file
    const second = new File(['updated-pdf'], 'updated-rx.pdf', { type: 'application/pdf' });
    await user.upload(fileInput, second);
    expect(await screen.findByText('updated-rx.pdf')).toBeInTheDocument();

    // Remove file
    await user.click(screen.getByRole('button', { name: /^remove$/i }));
    expect(screen.queryByText('updated-rx.pdf')).not.toBeInTheDocument();
  });
});
