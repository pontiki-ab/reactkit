'use client';

import { Fragment, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';

// RouteId passes the :id of the route to its child and keys the child by it. A new ID then starts a
// new child with no data, so its form and buttons never act on the record of the old ID.
export function RouteId({ children }: { children: (id: string) => ReactNode }) {
  const { id = '' } = useParams();
  return <Fragment key={id}>{children(id)}</Fragment>;
}
