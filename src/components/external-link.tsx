import { ExternalLink as ExternalLinkIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../ui/cn.js';
import { linkClass } from './class-names.js';

interface ExternalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

// ExternalLink opens another site in a new tab. It ends with the external-link icon, as the UI
// rules ask. The span keeps the icon from being the first element, so PageHeader keeps the text of
// the link on a phone.
export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cn(linkClass, className)}>
      <span>{children}</span>
      <ExternalLinkIcon className="ml-1 inline size-3.5 align-[-0.125em]" aria-hidden />
    </a>
  );
}
