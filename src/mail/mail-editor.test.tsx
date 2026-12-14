import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { TooltipProvider } from '../ui/tooltip.js';
import { replyExtensions } from './editor-extensions.js';
import { MailEditor, htmlText } from './mail-editor.js';

function renderEditor(disabled = false) {
  render(
    <TooltipProvider>
      <MailEditor
        extensions={replyExtensions}
        label="Reply text"
        onChange={() => undefined}
        disabled={disabled}
      />
    </TooltipProvider>,
  );
}

describe('MailEditor', () => {
  it('shows the five buttons of the editor', async () => {
    renderEditor();
    for (const label of ['Bold', 'Italic', 'Link', 'Bulleted list', 'Numbered list']) {
      expect(await screen.findByRole('button', { name: label })).toBeTruthy();
    }
    expect(screen.getByLabelText('Reply text')).toBeTruthy();
  });

  it('disables the buttons while disabled', async () => {
    renderEditor(true);
    expect(
      ((await screen.findByRole('button', { name: 'Bold' })) as HTMLButtonElement).disabled,
    ).toBe(true);
  });

  it('names the buttons in the language of the provider', async () => {
    render(
      <LocaleProvider locale="de">
        <TooltipProvider>
          <MailEditor
            extensions={replyExtensions}
            label="Antworttext"
            onChange={() => undefined}
            disabled={false}
          />
        </TooltipProvider>
      </LocaleProvider>,
    );
    expect(await screen.findByRole('button', { name: 'Fett' })).toBeTruthy();
  });
});

describe('htmlText', () => {
  it('returns the text of the tags', () => {
    expect(htmlText('<p>a <strong>b</strong></p>')).toBe('a b');
  });

  it('returns an empty string for an empty paragraph', () => {
    expect(htmlText('<p></p>')).toBe('');
  });
});
