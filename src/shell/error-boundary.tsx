'use client';

import { Component, type ReactNode } from 'react';
import { CircleAlertIcon, RefreshCwIcon, RotateCcwIcon } from 'lucide-react';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';

interface ErrorBoundaryState {
  error: Error | null;
}

// ErrorBoundary shows an error page in place of a render that threw. React logs the error itself.
// A page file that a deploy removed is the job of reloadOnPreloadError, so this boundary never reloads.
export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  render() {
    if (this.state.error === null) return this.props.children;
    return <ErrorPage error={this.state.error} onReset={() => this.setState({ error: null })} />;
  }
}

function ErrorPage({ error, onReset }: { error: Error; onReset: () => void }) {
  const text = useKitText();
  return (
    <div className="flex min-h-svh items-center justify-center bg-background p-8">
      <div className="flex w-full max-w-md flex-col items-center gap-4 text-center">
        <CircleAlertIcon className="size-12 text-destructive" aria-hidden />
        <h1 className="font-heading text-2xl font-semibold">{text.errorTitle}</h1>
        <p className="text-muted-foreground">{text.errorBody}</p>
        <details className="w-full rounded-lg bg-muted p-4 text-left">
          <summary className="cursor-pointer text-sm font-medium">{text.errorDetails}</summary>
          <pre className="mt-2 text-xs whitespace-pre-wrap text-destructive [overflow-wrap:anywhere]">
            {error.message}
          </pre>
        </details>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={onReset}>
            <RotateCcwIcon />
            {text.tryAgain}
          </Button>
          <Button variant="outline" onClick={() => window.location.reload()}>
            <RefreshCwIcon />
            {text.reloadPage}
          </Button>
        </div>
      </div>
    </div>
  );
}
