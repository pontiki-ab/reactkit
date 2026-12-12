import { formatDate } from '../format/index.js';
import { texts, type Locale } from '../locale/texts.js';
import { Card, CardContent } from '../ui/card.js';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

// LegalDocument is a legal page in one locale. Its texts write {brand} where the brand name goes.
export interface LegalDocument {
  title: string;
  description: string;
  // updated is the ISO date of the last edit.
  updated: string;
  sections: LegalSection[];
  // contact is a closing section whose text writes {email} where the address goes.
  contact?: { heading: string; text: string };
}

function filler(brandName: string) {
  return (text: string) => text.replaceAll('{brand}', brandName);
}

export interface LegalPageProps {
  document: LegalDocument;
  // locale picks the language of the date line. A server component has no LocaleProvider.
  locale: Locale;
  brandName: string;
  // email fills the contact section. Without it the page leaves that section out.
  email?: string | null;
}

// LegalPage renders a privacy policy, terms or disclaimer as one card with the date of its last edit.
export function LegalPage({ document, locale, brandName, email = null }: LegalPageProps) {
  const fill = filler(brandName);
  const contact = document.contact;
  const [beforeEmail, afterEmail] = contact ? fill(contact.text).split('{email}') : [];

  return (
    <Card className="overflow-hidden">
      <CardContent className="pt-6">
        <h1 className="mt-2 mb-4 text-3xl font-bold">{fill(document.title)}</h1>
        <div className="space-y-8">
          {document.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 text-lg font-semibold">{fill(section.heading)}</h2>
              <div className="space-y-3 text-muted-foreground">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{fill(paragraph)}</p>
                ))}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-6">
                    {section.items.map((item) => (
                      <li key={item}>{fill(item)}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
          {contact && email && (
            <section>
              <h2 className="mb-3 text-lg font-semibold">{fill(contact.heading)}</h2>
              <p className="text-muted-foreground">
                {beforeEmail}
                <a
                  href={`mailto:${email}`}
                  className="text-primary-hover underline underline-offset-4 hover:text-foreground"
                >
                  {email}
                </a>
                {afterEmail}
              </p>
            </section>
          )}
        </div>
        <p className="mt-8 border-t border-border pt-4 text-right text-sm text-muted-foreground">
          {texts[locale].lastUpdated} {formatDate(locale, document.updated)}
        </p>
      </CardContent>
    </Card>
  );
}

// legalMetadata is the title and the description of a legal page, for createSeo().pageMetadata.
export function legalMetadata(document: LegalDocument, brandName: string) {
  const fill = filler(brandName);
  return { title: fill(document.title), description: fill(document.description) };
}
