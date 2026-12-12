import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PostalAddress } from './postal-address.js';

describe('PostalAddress', () => {
  it('breaks the line between the parts of the address', () => {
    const { container } = render(
      <p>
        <PostalAddress lines={['gooodlet GmbH', 'Beispielweg 1', '10115 Berlin']} />
      </p>,
    );
    expect(container.querySelector('p')?.innerHTML).toBe(
      'gooodlet GmbH<br>Beispielweg 1<br>10115 Berlin',
    );
  });
});
