import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { NotFoundPage } from './not-found-page.js';

describe('NotFoundPage', () => {
  it('names the page in the tab and links to the start page', () => {
    render(
      <LocaleProvider locale="de">
        <MemoryRouter>
          <NotFoundPage appName="Shop" />
        </MemoryRouter>
      </LocaleProvider>,
    );

    expect(screen.getByRole('heading', { name: 'Seite nicht gefunden' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Zur Startseite' }).getAttribute('href')).toBe('/');
    expect(document.title).toBe('Seite nicht gefunden - Shop');
  });
});
