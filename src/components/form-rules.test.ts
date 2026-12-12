import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { requiredText } from './form-rules.js';

describe('requiredText', () => {
  const rule = requiredText(z.string().max(5, { error: 'At most 5 letters.' }), 'Enter a name.');

  it('asks for empty or blank input in its own words', () => {
    expect(rule.safeParse('').error?.issues.map((i) => i.message)).toEqual(['Enter a name.']);
    expect(rule.safeParse('   ').error?.issues[0].message).toBe('Enter a name.');
  });

  it('runs the rule of the spec after that, on the trimmed input', () => {
    expect(rule.parse(' Anna ')).toBe('Anna');
    expect(rule.safeParse('Annabelle').error?.issues[0].message).toBe('At most 5 letters.');
  });
});
