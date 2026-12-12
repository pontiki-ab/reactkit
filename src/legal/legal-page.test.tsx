import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LegalPage, legalMetadata, type LegalDocument } from './legal-page.js';

const terms: LegalDocument = {
  title: 'Villkor för {brand}',
  description: 'Hur {brand} får användas.',
  updated: '2026-12-09',
  sections: [
    {
      heading: 'Om {brand}',
      paragraphs: ['{brand} jämför räntor.'],
      items: ['Gratis', 'Utan konto'],
    },
  ],
  contact: { heading: 'Kontakt', text: 'Skriv till {email} om du har frågor.' },
};

describe('LegalPage', () => {
  it('fills the brand name and dates the page in the language of the locale', () => {
    render(<LegalPage document={terms} locale="sv" brandName="Sparfyren" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Villkor för Sparfyren' })).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Om Sparfyren' })).toBeTruthy();
    expect(screen.getByText('Sparfyren jämför räntor.')).toBeTruthy();
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Gratis',
      'Utan konto',
    ]);
    expect(screen.getByText('Senast uppdaterad 9 december 2026')).toBeTruthy();
  });

  it('leaves the contact section out without an email address', () => {
    render(<LegalPage document={terms} locale="en" brandName="Sparfyren" />);
    expect(screen.queryByText('Kontakt')).toBeNull();
    expect(screen.getByText('Last updated 9 December 2026')).toBeTruthy();
  });

  it('links the email address inside the contact text', () => {
    render(
      <LegalPage document={terms} locale="de" brandName="Sparfyren" email="info@example.test" />,
    );
    const link = screen.getByRole('link', { name: 'info@example.test' });
    expect(link.getAttribute('href')).toBe('mailto:info@example.test');
    expect(link.parentElement?.textContent).toBe('Skriv till info@example.test om du har frågor.');
    expect(screen.getByText('Zuletzt aktualisiert am 9. Dezember 2026')).toBeTruthy();
  });
});

describe('legalMetadata', () => {
  it('fills the brand name into the title and the description', () => {
    expect(legalMetadata(terms, 'Sparfyren')).toEqual({
      title: 'Villkor för Sparfyren',
      description: 'Hur Sparfyren får användas.',
    });
  });
});
