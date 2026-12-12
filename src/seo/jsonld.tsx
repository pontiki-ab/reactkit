export type JsonLdData = Record<string, unknown>;

// JsonLdRef points at an entity that another block of the page defines, such as the Organization.
export interface JsonLdRef {
  '@id': string;
}

const CONTEXT = 'https://schema.org';

// JSON.stringify leaves < as it is, so a text holding </script> would end the block early. The escape
// \u003c keeps it inside, and every JSON parser reads it back as <.
export function JsonLd({ data }: { data: JsonLdData }) {
  const json = JSON.stringify({ '@context': CONTEXT, ...data });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }}
    />
  );
}

export function organizationRef(siteUrl: string): JsonLdRef {
  return { '@id': `${siteUrl}/#organization` };
}

export function webSiteRef(siteUrl: string): JsonLdRef {
  return { '@id': `${siteUrl}/#website` };
}

export interface OrganizationInput {
  siteUrl: string;
  name: string;
  logo?: string;
  email?: string | null;
}

export function organization({ siteUrl, name, logo, email }: OrganizationInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'Organization',
    ...organizationRef(siteUrl),
    name,
    url: siteUrl,
    ...(logo && { logo }),
    ...(email && { email }),
  };
}

export interface WebSiteInput {
  siteUrl: string;
  name: string;
  description: string;
  // url is the home page in the language of the page.
  url: string;
  inLanguage: string;
  // searchUrl is the address of the site search with {search_term_string} where the query goes.
  searchUrl?: string;
}

export function webSite(input: WebSiteInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    ...webSiteRef(input.siteUrl),
    name: input.name,
    description: input.description,
    url: input.url,
    inLanguage: input.inLanguage,
    publisher: organizationRef(input.siteUrl),
    ...(input.searchUrl && {
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: input.searchUrl },
        'query-input': 'required name=search_term_string',
      },
    }),
  };
}

export interface NamedPage {
  name: string;
  url: string;
}

export interface WebPageInput extends NamedPage {
  siteUrl: string;
  description: string;
  inLanguage: string;
  // about is the subject of the page, such as organizationRef(siteUrl) or a FinancialProduct.
  about?: JsonLdData;
  // mainEntity points at the main thing of the page, such as a Service block with its own @id.
  mainEntity?: JsonLdRef;
}

// webPage describes one page. Its @id is the URL with #webpage, it is part of the WebSite, and the
// Organization publishes it.
export function webPage(input: WebPageInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'WebPage',
    '@id': `${input.url}#webpage`,
    name: input.name,
    description: input.description,
    url: input.url,
    inLanguage: input.inLanguage,
    isPartOf: webSiteRef(input.siteUrl),
    publisher: organizationRef(input.siteUrl),
    ...(input.about && { about: input.about }),
    ...(input.mainEntity && { mainEntity: input.mainEntity }),
  };
}

export function breadcrumbList(crumbs: NamedPage[]): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export interface NewsArticleInput {
  url: string;
  headline: string;
  description: string;
  // image is the absolute URL of the title image, or null.
  image: string | null;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  inLanguage: string;
  // publisher is the author too.
  publisher: JsonLdRef;
}

export function newsArticle(input: NewsArticleInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'NewsArticle',
    headline: input.headline,
    description: input.description,
    ...(input.image && { image: [input.image] }),
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: input.inLanguage,
    mainEntityOfPage: input.url,
    url: input.url,
    keywords: input.keywords,
    author: input.publisher,
    publisher: input.publisher,
  };
}

export interface QaPageInput {
  url: string;
  inLanguage: string;
  question: string;
  // answer is plain text.
  answer: string;
  // updatedAt is the ISO 8601 time of the last change.
  updatedAt: string;
}

export function qaPage({ url, inLanguage, question, answer, updatedAt }: QaPageInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'QAPage',
    url,
    inLanguage,
    mainEntity: {
      '@type': 'Question',
      name: question,
      answerCount: 1,
      dateModified: updatedAt,
      acceptedAnswer: { '@type': 'Answer', text: answer, dateModified: updatedAt, url },
    },
  };
}

export interface FaqItem {
  question: string;
  // answer is plain text.
  answer: string;
}

export function faqPage({
  inLanguage,
  items,
}: {
  inLanguage: string;
  items: FaqItem[];
}): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    inLanguage,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export interface DefinedTermInput extends NamedPage {
  // description is the definition as plain text.
  description: string;
}

export interface DefinedTermSetInput extends NamedPage {
  inLanguage: string;
  terms: DefinedTermInput[];
}

export function definedTermSet(input: DefinedTermSetInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'DefinedTermSet',
    name: input.name,
    url: input.url,
    inLanguage: input.inLanguage,
    hasDefinedTerm: input.terms.map((term) => ({
      '@type': 'DefinedTerm',
      name: term.name,
      description: term.description,
      url: term.url,
      inDefinedTermSet: input.url,
    })),
  };
}

export interface CourseInput extends NamedPage {
  description: string;
  inLanguage: string;
  provider: JsonLdRef;
  chapters: NamedPage[];
}

export function course(input: CourseInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'Course',
    name: input.name,
    description: input.description,
    url: input.url,
    inLanguage: input.inLanguage,
    provider: input.provider,
    hasPart: input.chapters.map((chapter) => ({
      '@type': 'LearningResource',
      name: chapter.name,
      url: chapter.url,
    })),
  };
}

export interface LearningResourceInput extends NamedPage {
  description: string;
  inLanguage: string;
  publisher: JsonLdRef;
  course: NamedPage;
  // position is the place of the chapter in the course, from 1.
  position: number;
}

export function learningResource(input: LearningResourceInput): JsonLdData {
  return {
    '@context': CONTEXT,
    '@type': 'LearningResource',
    name: input.name,
    description: input.description,
    url: input.url,
    inLanguage: input.inLanguage,
    position: input.position,
    isPartOf: { '@type': 'Course', name: input.course.name, url: input.course.url },
    publisher: input.publisher,
  };
}
