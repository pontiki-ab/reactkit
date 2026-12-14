import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmailFrame, frameDocument } from './email-frame.js';

describe('EmailFrame', () => {
  it('sandboxes the frame and puts the HTML in srcdoc', () => {
    render(<EmailFrame html="<p>Hello</p>" title="Email from anna@example.test" size="tall" />);
    const frame = screen.getByTitle('Email from anna@example.test');

    expect(frame.tagName).toBe('IFRAME');
    expect(frame.getAttribute('sandbox')).toBe('allow-popups allow-popups-to-escape-sandbox');
    expect(frame.getAttribute('srcdoc')).toContain('<p>Hello</p>');
  });
});

describe('frameDocument', () => {
  it('holds the policy, the base target and the HTML', () => {
    const doc = frameDocument('<p>Hello</p>');

    expect(doc).toContain('<meta http-equiv="Content-Security-Policy"');
    expect(doc).toContain('<base target="_blank">');
    expect(doc).toContain('<body><p>Hello</p></body>');
  });
});
