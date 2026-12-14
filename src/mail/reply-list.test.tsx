import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { testReply } from './mail.fake.js';
import { ReplyList } from './reply-list.js';

describe('ReplyList', () => {
  it('shows the replies in the given order, each body in a sandboxed frame', () => {
    render(
      <ReplyList
        replies={[
          testReply({ id: 'r1', staffEmail: 'eva@example.test', at: '2026-11-26T08:15:00Z' }),
          testReply({
            id: 'r2',
            staffEmail: 'tom@example.test',
            to: ['a@example.test', 'b@example.test'],
            at: '2026-11-27T10:40:00Z',
          }),
        ]}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Replies', level: 2 })).toBeTruthy();
    const lines = screen.getAllByText(/replied from/);
    expect(lines).toHaveLength(2);
    expect(lines[0].textContent).toContain(
      'eva@example.test replied from info@mail.example.test to anna@example.test',
    );
    expect(lines[1].textContent).toContain(
      'tom@example.test replied from info@mail.example.test to a@example.test, b@example.test',
    );
    const frames = document.querySelectorAll('iframe');
    expect(frames).toHaveLength(2);
    frames.forEach((f) =>
      expect(f.getAttribute('sandbox')).toBe('allow-popups allow-popups-to-escape-sandbox'),
    );
  });

  it('names an admin for a reply without a staff account', () => {
    render(<ReplyList replies={[testReply({ staffEmail: null })]} />);

    expect(screen.getByText(/^An admin replied from/)).toBeTruthy();
  });
});
