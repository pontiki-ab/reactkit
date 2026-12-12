import { Fragment } from 'react';

// PostalAddress puts each line of an address on a line of its own, such as in an Impressum.
export function PostalAddress({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ));
}
