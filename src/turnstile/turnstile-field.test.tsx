import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { TurnstileField, type TurnstileFieldProps } from './turnstile-field.js';
import { useTurnstileToken } from './use-turnstile-token.js';

type WidgetProps = {
  siteKey: string;
  onSuccess: (token: string) => void;
  onError: () => void;
  onBeforeInteractive?: () => void;
  options: Record<string, unknown>;
};

const widget = vi.hoisted(() => ({ props: undefined as unknown as WidgetProps, resets: 0 }));

function record(props: WidgetProps) {
  widget.props = props;
}

vi.mock('@marsidev/react-turnstile', async () => {
  const { forwardRef, useImperativeHandle } = await import('react');
  return {
    Turnstile: forwardRef((props: WidgetProps, ref) => {
      useImperativeHandle(ref, () => ({ reset: () => widget.resets++ }));
      record(props);
      return null;
    }),
  };
});

function Harness(props: Partial<TurnstileFieldProps>) {
  const turnstile = useTurnstileToken();
  return (
    <>
      <p>{`token:${turnstile.token}`}</p>
      <button onClick={turnstile.spend}>spend</button>
      <TurnstileField
        siteKey="1x00000000000000000000AA"
        turnstileRef={turnstile.ref}
        onSuccess={turnstile.onSuccess}
        onExpire={turnstile.onExpire}
        onError={turnstile.onError}
        {...props}
      />
    </>
  );
}

describe('TurnstileField', () => {
  it('drops the token when the widget reports an error', () => {
    render(<Harness />);
    act(() => widget.props.onSuccess('token-1'));
    expect(screen.getByText('token:token-1')).toBeTruthy();

    act(() => widget.props.onError());

    expect(screen.getByText('token:')).toBeTruthy();
  });

  it('drops the token and resets the widget once the token is spent', () => {
    render(<Harness />);
    act(() => widget.props.onSuccess('token-1'));
    const before = widget.resets;

    act(() => screen.getByText('spend').click());

    expect(screen.getByText('token:')).toBeTruthy();
    expect(widget.resets).toBe(before + 1);
  });

  it('shows the widget in the language of the provider', () => {
    render(
      <LocaleProvider locale="de">
        <Harness action="contact" />
      </LocaleProvider>,
    );
    expect(widget.props.siteKey).toBe('1x00000000000000000000AA');
    expect(widget.props.options).toEqual({
      action: 'contact',
      appearance: 'always',
      theme: 'auto',
      size: 'normal',
      language: 'de',
    });
  });

  it('passes the appearance and the interactive callback', () => {
    const onBeforeInteractive = vi.fn();
    render(
      <Harness
        appearance="interaction-only"
        theme="light"
        size="flexible"
        onBeforeInteractive={onBeforeInteractive}
      />,
    );
    expect(widget.props.options).toMatchObject({
      appearance: 'interaction-only',
      theme: 'light',
      size: 'flexible',
      language: 'en',
    });
    widget.props.onBeforeInteractive?.();
    expect(onBeforeInteractive).toHaveBeenCalledOnce();
  });
});
