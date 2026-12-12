'use client';

import { useState } from 'react';

export interface Action {
  busy: boolean;
  run<T>(work: () => Promise<T>, onDone?: (result: T) => void): Promise<void>;
}

// The client already shows the error of work, so run drops it. An error thrown in onDone still rejects.
export function useAction(): Action {
  const [busy, setBusy] = useState(false);

  const run = <T>(work: () => Promise<T>, onDone?: (result: T) => void) => {
    setBusy(true);
    return work()
      .then(
        (result) => onDone?.(result),
        () => undefined,
      )
      .finally(() => setBusy(false));
  };

  return { busy, run };
}
