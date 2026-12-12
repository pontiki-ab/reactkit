'use client';

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Filter,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Send,
  Trash2,
  Upload,
  X,
  type LucideIcon,
} from 'lucide-react';
import { createContext, useContext, type ReactNode } from 'react';

type CoreActionIcons = Record<
  | 'create'
  | 'edit'
  | 'delete'
  | 'save'
  | 'cancel'
  | 'refresh'
  | 'download'
  | 'upload'
  | 'open'
  | 'back'
  | 'search'
  | 'copy'
  | 'send'
  | 'reset'
  | 'filter'
  | 'apply',
  LucideIcon
>;

export const ACTION_ICONS: CoreActionIcons = {
  create: Plus,
  edit: Pencil,
  delete: Trash2,
  save: Save,
  cancel: X,
  refresh: RefreshCw,
  download: Download,
  upload: Upload,
  open: ArrowRight,
  back: ArrowLeft,
  search: Search,
  copy: Copy,
  send: Send,
  reset: RotateCcw,
  filter: Filter,
  apply: Check,
};

// An app adds its own actions to ActionIcons through module augmentation, then passes the full map
// to ActionIconsProvider. The README shows how.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ActionIcons extends CoreActionIcons {}

export type ActionName = keyof ActionIcons;

const ActionIconsContext = createContext<ActionIcons>(ACTION_ICONS);

export function ActionIconsProvider({
  icons,
  children,
}: {
  icons: ActionIcons;
  children: ReactNode;
}) {
  return <ActionIconsContext.Provider value={icons}>{children}</ActionIconsContext.Provider>;
}

export function ActionIcon({ action }: { action: ActionName }) {
  const Icon = useContext(ActionIconsContext)[action];
  return <Icon aria-hidden />;
}
