'use client';

import { useKitText } from '../locale/index.js';
import { Notice } from './notice.js';

// LoadFailed replaces a page or a section whose data did not load. The API client has already shown
// the reason in a toast, so the text here only says what to do.
export function LoadFailed({ message }: { message?: string }) {
  const t = useKitText();
  return (
    <Notice tone="danger" role="alert">
      <p>{message ?? t.loadFailed}</p>
    </Notice>
  );
}
