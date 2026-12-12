import { describe, expect, it } from 'vitest';
import { saveFile } from '../api/save-file.js';
import { stubDownloads } from './downloads.js';

describe('stubDownloads', () => {
  it('records the name and the blob of each saved file', () => {
    const saved = stubDownloads();
    const blob = new Blob(['{}'], { type: 'application/json' });

    saveFile(blob, 'export.json');

    expect(saved).toEqual([{ name: 'export.json', blob }]);
  });
});
