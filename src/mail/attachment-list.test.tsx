import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { stubDownloads } from '../testing/downloads.js';
import { AttachmentList } from './attachment-list.js';
import { fakeMailApi } from './mail.fake.js';

const stored = { id: 'a1', filename: 'notice.pdf', sizeBytes: 2048, stored: true };
const large = { id: 'a2', filename: 'video.mp4', sizeBytes: 31457280, stored: false };

describe('AttachmentList', () => {
  it('downloads a stored file and saves it under its name', async () => {
    const saved = stubDownloads();
    const api = fakeMailApi();
    render(<AttachmentList api={api} emailId="m2" attachments={[stored]} />);

    fireEvent.click(screen.getByRole('button', { name: 'Download notice.pdf' }));

    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0].name).toBe('notice.pdf');
    expect(await saved[0].blob?.text()).toBe('file bytes');
    expect(api.downloadEmailAttachment).toHaveBeenCalledWith('m2', 'a1');
  });

  it('saves a file without a name under a word for an attachment', async () => {
    const saved = stubDownloads();
    render(
      <AttachmentList
        api={fakeMailApi()}
        emailId="m2"
        attachments={[{ ...stored, filename: null }]}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: /^Download/ }));

    await waitFor(() => expect(saved).toHaveLength(1));
    expect(saved[0].name).toBe('attachment');
  });

  it('shows a text and no button for a file that is not stored', () => {
    render(<AttachmentList api={fakeMailApi()} emailId="m2" attachments={[large]} />);

    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('Too large to store. Not available.')).toBeTruthy();
  });

  it('shows the size of each file', () => {
    render(<AttachmentList api={fakeMailApi()} emailId="m2" attachments={[stored, large]} />);

    expect(screen.getByText('2 kB')).toBeTruthy();
    expect(screen.getByText('31.5 MB')).toBeTruthy();
  });
});
