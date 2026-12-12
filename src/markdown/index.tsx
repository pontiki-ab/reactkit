import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { linkClass } from '../components/class-names.js';
import { cn } from '../ui/cn.js';

export { articleBodyClass } from './article-body.js';

const COMPONENTS: Components = {
  h1: ({ node: _node, ...props }) => <h3 className="mt-2 text-base font-semibold" {...props} />,
  h2: ({ node: _node, ...props }) => <h3 className="mt-2 text-sm font-semibold" {...props} />,
  h3: ({ node: _node, ...props }) => <h4 className="mt-2 text-sm font-semibold" {...props} />,
  p: ({ node: _node, ...props }) => <p className="leading-relaxed" {...props} />,
  ul: ({ node: _node, ...props }) => (
    <ul className="flex list-disc flex-col gap-1.5 pl-5" {...props} />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol className="flex list-decimal flex-col gap-1.5 pl-5" {...props} />
  ),
  a: ({ node: _node, ...props }) => (
    <a className={linkClass} target="_blank" rel="noopener noreferrer" {...props} />
  ),
  code: ({ node: _node, ...props }) => (
    <code className="rounded bg-muted px-1 py-0.5 text-xs" {...props} />
  ),
  pre: ({ node: _node, ...props }) => (
    <pre className="overflow-x-auto rounded-lg bg-muted p-3 text-xs [&_code]:p-0" {...props} />
  ),
};

function componentsFor(onLinkClick: ((href: string) => void) | undefined): Components {
  if (!onLinkClick) return COMPONENTS;
  return {
    ...COMPONENTS,
    a: ({ node: _node, href, ...props }) => (
      <a
        className={linkClass}
        href={href}
        onClick={(e) => {
          e.preventDefault();
          if (href) onLinkClick(href);
        }}
        {...props}
      />
    ),
  };
}

function webLinkOnly(url: string): string {
  return /^https?:\/\//i.test(url) ? url : '';
}

interface MarkdownViewProps {
  source: string;
  className?: string;
  // onLinkClick opens each link in place of a new tab, such as in a desktop window that has no tabs.
  onLinkClick?: (href: string) => void;
  // skipImages drops each image with its alt text, for a page whose CSP blocks the image hosts.
  skipImages?: boolean;
}

// MarkdownView shows Markdown that a person or a model wrote, such as a report. It drops raw HTML,
// and only http and https links work. Each link opens in a new tab, unless onLinkClick opens it.
export function MarkdownView({ source, className, onLinkClick, skipImages }: MarkdownViewProps) {
  return (
    <div
      className={cn(
        'flex max-w-prose min-w-0 flex-col gap-2 text-sm [overflow-wrap:anywhere]',
        className,
      )}
    >
      <ReactMarkdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        components={componentsFor(onLinkClick)}
        disallowedElements={skipImages ? ['img'] : undefined}
        urlTransform={webLinkOnly}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
