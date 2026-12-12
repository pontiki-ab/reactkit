import { z } from 'zod';

// requiredText checks for empty input in the caller's words before the rule from the spec runs.
// Chained after that rule, the check would come second, and the form would show zod's default text.
export function requiredText(rule: z.ZodType<string, string>, message: string) {
  return z.string().trim().min(1, { error: message }).pipe(rule);
}
