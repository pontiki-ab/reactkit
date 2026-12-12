import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip.js';
import { ActionIcon, type ActionName } from './action-icon.js';

type IconButtonProps = Omit<ComponentProps<typeof Button>, 'children' | 'asChild'> & {
  action: ActionName;
  label: string;
  // to opens a route of the app. href opens another site in a new tab.
  to?: string;
  href?: string;
};

// IconButton is a button with an icon and no visible text. label is its accessible name and its
// tooltip.
export function IconButton({ action, label, to, href, ...props }: IconButtonProps) {
  const icon = <ActionIcon action={action} />;
  let content = icon;
  if (to) content = <Link to={to}>{icon}</Link>;
  if (href) {
    content = (
      <a href={href} target="_blank" rel="noreferrer">
        {icon}
      </a>
    );
  }
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label={label}
          asChild={Boolean(to || href)}
          {...props}
        >
          {content}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
