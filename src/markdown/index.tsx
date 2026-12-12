import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '../ui/cn.js';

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
    <a
      className="font-medium text-primary underline underline-offset-4"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  code: ({ node: _node, ...props }) => (
    <code className="rounded bg-muted px-1 py-0.5 text-xs" {...props} />
  ),
  pre: ({ node: _node, ...props }) => (
    <pre className="overflow-x-auto rounded-lg bg-muted p-3 text-xs [&_code]:p-0" {...props} />
  ),
};

function webLinkOnly(url: string): string {
  return /^https?:\/\//i.test(url) ? url : '';
}

// MarkdownView shows Markdown that a person or a model wrote, such as a report. It drops raw HTML,
// and only http and https links work. Each link opens in a new tab.
export function MarkdownView({ source, className }: { source: string; className?: string }) {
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
        components={COMPONENTS}
        urlTransform={webLinkOnly}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
