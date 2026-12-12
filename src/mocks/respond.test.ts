import { describe, expect, it } from 'vitest';
import { conflict, createdJson, listAll, noContent, notFound, page, problem } from './respond.js';

describe('problem', () => {
  it('answers an RFC 9457 problem with the title of the status', async () => {
    const answer = problem(422, 'name: too long', 'name_too_long');

    expect(answer.status).toBe(422);
    expect(answer.headers.get('Content-Type')).toBe('application/problem+json');
    await expect(answer.json()).resolves.toEqual({
      type: 'about:blank',
      title: 'Unprocessable Entity',
      status: 422,
      detail: 'name: too long',
      instance: null,
      code: 'name_too_long',
    });
  });

  it('has short forms for 404 and 409', async () => {
    expect(notFound().status).toBe(404);
    const taken = conflict('slug taken', 'slug_taken');
    expect(taken.status).toBe(409);
    await expect(taken.json()).resolves.toMatchObject({ title: 'Conflict', code: 'slug_taken' });
  });
});

describe('page and listAll', () => {
  const items = Array.from({ length: 60 }, (_, i) => i);

  it('answers the page that offset and limit ask for, with the total', async () => {
    await expect(
      page(items, new URL('https://api.example.test/api/v1/x?offset=55&limit=10')).json(),
    ).resolves.toEqual({ items: [55, 56, 57, 58, 59], total: 60 });
    const first = await page(items, new URL('https://api.example.test/api/v1/x')).json();
    expect(first.items).toHaveLength(50);
  });

  it('answers every item for a list without paging', async () => {
    await expect(listAll([1, 2]).json()).resolves.toEqual({ items: [1, 2], total: 2 });
  });
});

describe('createdJson and noContent', () => {
  it('answer 201 with the body and 204 without one', async () => {
    const created = createdJson({ id: 'u1' });
    expect(created.status).toBe(201);
    await expect(created.json()).resolves.toEqual({ id: 'u1' });
    expect(noContent().status).toBe(204);
  });
});
