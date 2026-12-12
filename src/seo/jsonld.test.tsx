import { render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  JsonLd,
  breadcrumbList,
  course,
  definedTermSet,
  faqPage,
  learningResource,
  newsArticle,
  organization,
  organizationRef,
  qaPage,
  webPage,
  webSite,
} from './jsonld.js';

const SITE = 'https://sparfyren.example.test';

describe('JsonLd', () => {
  it('adds the schema.org context', () => {
    const { container } = render(<JsonLd data={{ '@type': 'Thing', name: 'A' }} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(JSON.parse(script?.textContent ?? '')).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Thing',
      name: 'A',
    });
  });

  it('keeps a title that holds </script> inside the block', () => {
    const headline = 'Rates </script><script>alert(1)</script>';
    const html = renderToStaticMarkup(<JsonLd data={{ '@type': 'NewsArticle', headline }} />);
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(html).not.toContain('<script>alert');

    const doc = new DOMParser().parseFromString(`<head>${html}</head>`, 'text/html');
    const scripts = doc.querySelectorAll('script');
    expect(scripts).toHaveLength(1);
    expect(JSON.parse(scripts[0].textContent ?? '')).toMatchObject({ headline });
  });
});

describe('breadcrumbList', () => {
  it('numbers the crumbs from 1', () => {
    const list = breadcrumbList([
      { name: 'Start', url: `${SITE}/sv` },
      { name: 'Om oss', url: `${SITE}/sv/om-oss` },
    ]) as { itemListElement: { position: number; name: string; item: string }[] };
    expect(list.itemListElement.map((item) => [item.position, item.name, item.item])).toEqual([
      [1, 'Start', `${SITE}/sv`],
      [2, 'Om oss', `${SITE}/sv/om-oss`],
    ]);
  });
});

describe('organization', () => {
  it('names the brand and has the id that organizationRef points at', () => {
    const org = organization({ siteUrl: SITE, name: 'Sparfyren' });
    expect(org).toMatchObject({ '@type': 'Organization', name: 'Sparfyren', url: SITE });
    expect(org).toMatchObject(organizationRef(SITE));
    expect(organizationRef(SITE)).toEqual({ '@id': `${SITE}/#organization` });
  });

  it('has the contact address and the logo only when they are known', () => {
    expect(organization({ siteUrl: SITE, name: 'S', email: 'info@example.test' })).toMatchObject({
      email: 'info@example.test',
    });
    const bare = organization({ siteUrl: SITE, name: 'S', email: null });
    expect(bare).not.toHaveProperty('email');
    expect(bare).not.toHaveProperty('logo');
  });
});

describe('webSite', () => {
  const input = {
    siteUrl: SITE,
    name: 'Sparfyren',
    description: 'Text',
    url: `${SITE}/en`,
    inLanguage: 'en-GB',
  };

  it('has a search action when the site has a search', () => {
    const site = webSite({
      ...input,
      searchUrl: `${SITE}/en/learn/dictionary?q={search_term_string}`,
    }) as { potentialAction: { target: { urlTemplate: string } } };
    expect(site).toMatchObject({ inLanguage: 'en-GB', publisher: organizationRef(SITE) });
    expect(site.potentialAction.target.urlTemplate).toBe(
      `${SITE}/en/learn/dictionary?q={search_term_string}`,
    );
  });

  it('has no search action without a search', () => {
    expect(webSite(input)).not.toHaveProperty('potentialAction');
  });
});

describe('newsArticle', () => {
  const input = {
    url: `${SITE}/sv/nyheter/sparnyhet-1`,
    headline: 'Sparnyhet 1',
    description: 'Så ändras sparräntorna.',
    image: null,
    datePublished: '2026-11-14T08:00:00Z',
    dateModified: '2026-11-15T08:00:00Z',
    keywords: ['Räntor'],
    inLanguage: 'sv-SE',
    publisher: organizationRef(SITE),
  };

  it('names the article, its dates and the publisher', () => {
    expect(newsArticle(input)).toMatchObject({
      '@type': 'NewsArticle',
      headline: 'Sparnyhet 1',
      inLanguage: 'sv-SE',
      datePublished: '2026-11-14T08:00:00Z',
      author: { '@id': `${SITE}/#organization` },
      publisher: { '@id': `${SITE}/#organization` },
    });
  });

  it('has an image only when the article has one', () => {
    expect(newsArticle(input)).not.toHaveProperty('image');
    expect(newsArticle({ ...input, image: `${SITE}/news-images/a.jpg` })).toMatchObject({
      image: [`${SITE}/news-images/a.jpg`],
    });
  });
});

describe('qaPage', () => {
  it('holds one question with its accepted answer', () => {
    expect(
      qaPage({
        url: `${SITE}/sv/fragor/1`,
        inLanguage: 'sv-SE',
        question: 'Vad är ränta?',
        answer: 'Priset för pengar.',
        updatedAt: '2026-11-14T08:00:00Z',
      }),
    ).toMatchObject({
      '@type': 'QAPage',
      mainEntity: {
        '@type': 'Question',
        name: 'Vad är ränta?',
        answerCount: 1,
        acceptedAnswer: { '@type': 'Answer', text: 'Priset för pengar.' },
      },
    });
  });
});

describe('learning builders', () => {
  it('builds a course with its chapters and a chapter that points back', () => {
    const chapters = [{ name: 'Räntan', url: 'https://x.test/k/r' }];
    expect(
      course({
        name: 'Kurs',
        description: 'Text',
        url: 'https://x.test/k',
        inLanguage: 'sv-SE',
        provider: organizationRef(SITE),
        chapters,
      }),
    ).toMatchObject({
      '@type': 'Course',
      provider: organizationRef(SITE),
      hasPart: [{ '@type': 'LearningResource', name: 'Räntan' }],
    });
    expect(
      learningResource({
        name: 'Räntan',
        description: 'Text',
        url: 'https://x.test/k/r',
        inLanguage: 'sv-SE',
        publisher: organizationRef(SITE),
        position: 2,
        course: { name: 'Kurs', url: 'https://x.test/k' },
      }),
    ).toMatchObject({ '@type': 'LearningResource', position: 2, isPartOf: { '@type': 'Course' } });
  });
});

describe('list builders', () => {
  it('builds a FAQPage with one Question per item', () => {
    expect(
      faqPage({ inLanguage: 'en-GB', items: [{ question: 'Q?', answer: 'A.' }] }),
    ).toMatchObject({
      '@type': 'FAQPage',
      inLanguage: 'en-GB',
      mainEntity: [{ '@type': 'Question', name: 'Q?', acceptedAnswer: { text: 'A.' } }],
    });
  });

  it('builds a DefinedTermSet that names its set on each term', () => {
    const set = definedTermSet({
      name: 'Ordlista',
      url: 'https://x.test/o',
      inLanguage: 'sv-SE',
      terms: [{ name: 'Ränta', description: 'Priset', url: 'https://x.test/o#ranta' }],
    });
    expect(set).toMatchObject({
      '@type': 'DefinedTermSet',
      hasDefinedTerm: [{ '@type': 'DefinedTerm', inDefinedTermSet: 'https://x.test/o' }],
    });
  });
});

describe('webPage', () => {
  const page = {
    siteUrl: SITE,
    name: 'Om oss',
    url: `${SITE}/sv/om-oss`,
    description: 'Vilka vi är.',
    inLanguage: 'sv-SE',
  };

  it('points at the WebSite and the Organization of the site', () => {
    expect(webPage(page)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${SITE}/sv/om-oss#webpage`,
      name: 'Om oss',
      description: 'Vilka vi är.',
      url: `${SITE}/sv/om-oss`,
      inLanguage: 'sv-SE',
      isPartOf: { '@id': `${SITE}/#website` },
      publisher: { '@id': `${SITE}/#organization` },
    });
  });

  it('has the subject and the main entity only when they are given', () => {
    const data = webPage({
      ...page,
      about: { '@type': 'FinancialProduct', name: 'Bolån' },
      mainEntity: { '@id': `${SITE}/sv/om-oss#service` },
    });
    expect(data.about).toEqual({ '@type': 'FinancialProduct', name: 'Bolån' });
    expect(data.mainEntity).toEqual({ '@id': `${SITE}/sv/om-oss#service` });
  });
});
