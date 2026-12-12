import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb.js';

describe('Breadcrumb', () => {
  it('renders the trail with the ellipsis label of the locale', () => {
    render(
      <LocaleProvider locale="de">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Start</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Zinsen</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </LocaleProvider>,
    );
    expect(screen.getByRole('link', { name: 'Start' }).getAttribute('href')).toBe('/');
    expect(screen.getByText('Mehr')).toBeTruthy();
    expect(screen.getByText('Zinsen').getAttribute('aria-current')).toBe('page');
  });
});
