import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Field } from './field.js';

describe('Field', () => {
  it('labels the input and shows the hint', () => {
    render(
      <Field label="Name" hint="As on the website">
        <input />
      </Field>,
    );

    expect(screen.getByLabelText('Name')).toBeTruthy();
    expect(screen.getByText('As on the website')).toBeTruthy();
  });

  it('shows the error in place of the hint', () => {
    render(
      <Field label="Name" hint="As on the website" error="Enter a name.">
        <input />
      </Field>,
    );

    expect(screen.getByRole('alert').textContent).toBe('Enter a name.');
    expect(screen.queryByText('As on the website')).toBeNull();
  });
});
