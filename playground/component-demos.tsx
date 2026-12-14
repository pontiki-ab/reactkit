import { useState, type ComponentType } from 'react';
import { ACTION_ICONS, ActionIcon, type ActionName } from '@yama6a/reactkit/components/action-icon';
import { BackLink } from '@yama6a/reactkit/components/back-link';
import {
  cardClass,
  cellClass,
  inputClass,
  linkClass,
  rowClass,
} from '@yama6a/reactkit/components/class-names';
import { ConfirmDialog } from '@yama6a/reactkit/components/confirm-dialog';
import { DataTable } from '@yama6a/reactkit/components/data-table';
import { DeleteButton } from '@yama6a/reactkit/components/delete-button';
import { DetailList } from '@yama6a/reactkit/components/detail-list';
import { EmptyState } from '@yama6a/reactkit/components/empty-state';
import { ExternalLink } from '@yama6a/reactkit/components/external-link';
import { Field } from '@yama6a/reactkit/components/field';
import { FilterButtons } from '@yama6a/reactkit/components/filter-buttons';
import { FormActions } from '@yama6a/reactkit/components/form-actions';
import { IconButton } from '@yama6a/reactkit/components/icon-button';
import { LoadFailed } from '@yama6a/reactkit/components/load-failed';
import { NativeSelect } from '@yama6a/reactkit/components/native-select';
import { Notice } from '@yama6a/reactkit/components/notice';
import { PageHeader } from '@yama6a/reactkit/components/page-header';
import { PageSkeleton } from '@yama6a/reactkit/components/page-skeleton';
import { RelativeTime } from '@yama6a/reactkit/components/relative-time';
import { ResponsiveDialog } from '@yama6a/reactkit/components/responsive-dialog';
import { RouteId } from '@yama6a/reactkit/components/route-id';
import { SearchInput } from '@yama6a/reactkit/components/search-input';
import { SectionTitle } from '@yama6a/reactkit/components/section-title';
import { ShowMore } from '@yama6a/reactkit/components/show-more';
import { status, StatusBadge, StatusIcon, type Status } from '@yama6a/reactkit/components/status';
import { Button } from '@yama6a/reactkit/ui/button';
import { Input } from '@yama6a/reactkit/ui/input';
import { Route, Routes } from 'react-router-dom';
import {
  AlertTriangleIcon,
  BadgeCheckIcon,
  BellRingIcon,
  ClockIcon,
  FingerprintIcon,
  ListIcon,
  PanelBottomIcon,
  CodeIcon,
  FilterIcon,
  Hand,
  InboxIcon,
  LandmarkIcon,
  LayoutTemplateIcon,
  LinkIcon,
  ListPlusIcon,
  LoaderCircle,
  MessageSquareWarningIcon,
  PencilLineIcon,
  SearchX,
  ShapesIcon,
  SquareDashedIcon,
  TableIcon,
  TextSearchIcon,
  Trash2Icon,
  type LucideIcon,
} from 'lucide-react';

const OFFER_STATUSES = {
  active: status('Active', 'success'),
  pending: status('Pending', 'warning'),
  failed: status('Failed', 'danger'),
  running: status('Running', 'info', LoaderCircle, true),
  manual: status('Manual', 'neutral', Hand),
} satisfies Record<string, Status>;

// The demos show times relative to the moment the page opens.
const opened = Date.now();
const ago = (minutes: number) => new Date(opened - minutes * 60_000).toISOString();

const offers = [
  {
    id: 'seb',
    name: 'SEB Sparkonto',
    provider: 'SEB',
    kind: 'Savings',
    updated: ago(3),
    status: 'active',
  },
  {
    id: 'nordea',
    name: 'Nordea Fasträntekonto 12 månader',
    provider: 'Nordea',
    kind: 'Fixed term',
    updated: ago(190),
    status: 'pending',
  },
  {
    id: 'avanza',
    name: 'Avanza Sparkonto+',
    provider: 'Avanza',
    kind: 'Savings',
    updated: ago(60 * 26),
    status: 'failed',
  },
] as const;

const customers = [
  {
    name: 'Physiotherapie am Schlosspark Charlottenburg-Wilmersdorf GmbH',
    contact: 'Anna Schmidt',
    email: 'anna@example.de',
    seats: 12,
    status: 'active',
  },
  {
    name: 'praxis.nord@kundenservice-verwaltung.example.de',
    contact: 'Jonas Weber',
    email: 'jonas.weber@example.de',
    seats: 4,
    status: 'pending',
  },
] as const;

const rates = [
  { day: '2026-12-01', seb: 2.5, nordea: 2.35, avanza: 2.8, lf: 2.4, swedbank: 2.25 },
  { day: '2026-11-01', seb: 2.6, nordea: 2.45, avanza: 2.95, lf: 2.5, swedbank: 2.3 },
  { day: '2026-10-01', seb: 2.75, nordea: 2.6, avanza: 3.1, lf: 2.65, swedbank: 2.45 },
];

function PageHeaderDemo() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="SEB Sparkonto"
        icon={LandmarkIcon}
        description="Variable rate savings account. The crawler reads the rate page every morning."
        meta={<StatusBadge status={OFFER_STATUSES.active} />}
        actions={
          <>
            <Button variant="outline">
              <ActionIcon action="refresh" />
              Crawl now
            </Button>
            <Button>
              <ActionIcon action="edit" />
              Edit
            </Button>
          </>
        }
      />
      <PageHeader
        title="Disk on tc2 is 91 % full"
        description="A link with a trailing icon keeps its text on a phone."
        actions={<ExternalLink href="https://example.com">Open the rule in Grafana</ExternalLink>}
      />
    </div>
  );
}

function EmptyStateDemo() {
  return (
    <div className="flex flex-col gap-3">
      <EmptyState
        action={
          <Button size="sm">
            <ActionIcon action="create" />
            Add a provider
          </Button>
        }
      >
        No providers yet.
      </EmptyState>
      <EmptyState icon={SearchX} title="No match">
        No product has this text in its name, provider or slug.
      </EmptyState>
    </div>
  );
}

function NoticeDemo() {
  return (
    <div className="flex flex-col gap-2">
      <Notice tone="info">
        <p>The crawler runs every morning at 06:00.</p>
      </Notice>
      <Notice tone="success" title="Published">
        <p>Readers see the article now.</p>
      </Notice>
      <Notice
        tone="warning"
        action={
          <Button size="sm" variant="outline">
            Review
          </Button>
        }
      >
        <p>3 rates jumped by more than 1 percentage point.</p>
      </Notice>
      <Notice tone="danger" role="alert">
        <p>The last run failed after 30 s.</p>
      </Notice>
    </div>
  );
}

function LoadingDemo() {
  return (
    <div className="flex flex-col gap-4">
      <PageSkeleton />
      <LoadFailed />
    </div>
  );
}

function ConfirmDialogDemo() {
  const [deleting, setDeleting] = useState(false);
  const [explaining, setExplaining] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        trigger={
          <Button variant="destructive">
            <ActionIcon action="delete" />
            Delete SEB
          </Button>
        }
        title="Delete SEB?"
        warning="Its 4 products and their rate history go too."
        confirmLabel="Delete"
        confirmAction="delete"
        onConfirm={() => setDeleting(false)}
      />
      <ConfirmDialog
        open={explaining}
        onOpenChange={setExplaining}
        trigger={<Button variant="outline">Why locked?</Button>}
        title="This provider is locked"
        warning="A product of this provider is in a published article."
      >
        <p>Unpublish the article first.</p>
      </ConfirmDialog>
    </div>
  );
}

function ResponsiveDialogDemo() {
  const [inviting, setInviting] = useState(false);
  const [viewing, setViewing] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => setInviting(true)}>
        Invite a member
      </Button>
      <ResponsiveDialog
        open={inviting}
        onClose={() => setInviting(false)}
        title="Invite a member"
        description="They get an email with a sign-in link."
        footer={<Button onClick={() => setInviting(false)}>Send invite</Button>}
      >
        <Field label="Email">
          <Input type="email" placeholder="anna@example.com" />
        </Field>
      </ResponsiveDialog>
      <Button variant="outline" onClick={() => setViewing(true)}>
        Show the rate history
      </Button>
      <ResponsiveDialog
        open={viewing}
        onClose={() => setViewing(false)}
        title="SEB, 3 months"
        size="lg"
        tall
      >
        <ul className="flex flex-col gap-2">
          {['2026-12-01: 2.94 %', '2026-11-01: 3.04 %', '2026-10-01: 3.14 %'].map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </ResponsiveDialog>
    </div>
  );
}

function DataTableDemo() {
  return (
    <div className="flex flex-col gap-4">
      <DataTable columns={['Product', 'Provider', 'Kind', 'Updated', 'Status', '']}>
        {offers.map((o) => (
          <tr key={o.id} className={rowClass}>
            <td className={`${cellClass} font-medium`}>
              <a href={`#${o.id}`} className={linkClass}>
                {o.name}
              </a>
            </td>
            <td className={cellClass}>{o.provider}</td>
            <td data-label="Kind" className={cellClass}>
              {o.kind}
            </td>
            <td data-label="Updated" className={cellClass}>
              <RelativeTime at={o.updated} />
            </td>
            <td data-status className={cellClass}>
              <StatusBadge status={OFFER_STATUSES[o.status]} />
            </td>
            <td className={`${cellClass} text-right`}>
              <IconButton action="edit" label={`Edit ${o.name}`} />
            </td>
          </tr>
        ))}
      </DataTable>
      <DataTable columns={['Customer', 'Contact', 'Email', 'Seats', 'Status', '']}>
        {customers.map((c) => (
          <tr key={c.email} className={rowClass}>
            <td className={`${cellClass} font-medium`}>{c.name}</td>
            <td className={cellClass}>{c.contact}</td>
            <td className={cellClass}>{c.email}</td>
            <td data-label="Seats" className={cellClass}>
              {c.seats}
            </td>
            <td data-status className={cellClass}>
              <StatusBadge status={OFFER_STATUSES[c.status]} />
            </td>
            <td className={`${cellClass} text-right`}>
              <IconButton action="edit" label={`Edit ${c.name}`} />
            </td>
          </tr>
        ))}
      </DataTable>
      <DataTable
        mobile="scroll"
        columns={[
          'Day',
          { label: 'SEB', align: 'right' },
          { label: 'Nordea', align: 'right' },
          { label: 'Avanza', align: 'right' },
          { label: 'LF', align: 'right' },
          { label: 'Swedbank', align: 'right' },
        ]}
      >
        {rates.map((r) => (
          <tr key={r.day} className={rowClass}>
            <td className={cellClass}>{r.day}</td>
            {[r.seb, r.nordea, r.avanza, r.lf, r.swedbank].map((rate, i) => (
              <td key={i} className={`${cellClass} text-right`}>
                {rate.toFixed(2)}&nbsp;%
              </td>
            ))}
          </tr>
        ))}
      </DataTable>
    </div>
  );
}

const filters = [
  { value: 'all', label: 'All', count: 3 },
  { value: 'active', label: 'Active', icon: OFFER_STATUSES.active.icon, count: 1 },
  { value: 'pending', label: 'Pending', icon: OFFER_STATUSES.pending.icon, count: 1 },
  { value: 'failed', label: 'Failed', icon: OFFER_STATUSES.failed.icon, count: 1 },
] as const;

function FilterButtonsDemo() {
  const [value, setValue] = useState<(typeof filters)[number]['value']>('all');
  return <FilterButtons label="Status" options={filters} value={value} onChange={setValue} />;
}

function FormDemo() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <Field label="Name" hint="As the bank writes it on its website.">
        <Input defaultValue="SEB Sparkonto" />
      </Field>
      <Field label="Slug" error="This slug is taken. Choose another one.">
        <Input defaultValue="seb" aria-invalid />
      </Field>
      <Field label="Note">
        <input className={inputClass} placeholder="A plain input with inputClass" />
      </Field>
      <FormActions>
        <Button type="submit">
          <ActionIcon action="save" />
          Save
        </Button>
        <Button type="button" variant="outline">
          <ActionIcon action="cancel" />
          Cancel
        </Button>
      </FormActions>
    </form>
  );
}

function RelativeTimeDemo() {
  return (
    <ul className="flex flex-col gap-1 text-sm">
      {[0, 5, 180, 60 * 30, 60 * 24 * 40].map((minutes) => (
        <li key={minutes}>
          <RelativeTime at={ago(minutes)} />
        </li>
      ))}
    </ul>
  );
}

function LinksDemo() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <BackLink to="/">Providers</BackLink>
      <SectionTitle icon={BellRingIcon}>Rate alerts</SectionTitle>
      <SectionTitle>Section without an icon</SectionTitle>
      <p>
        Read the terms on <ExternalLink href="https://example.com">example.com</ExternalLink>.
      </p>
    </div>
  );
}

function ActionIconDemo() {
  return (
    <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
      {(Object.keys(ACTION_ICONS) as ActionName[]).map((action) => (
        <li key={action} className="flex items-center gap-2 [&_svg]:size-4">
          <ActionIcon action={action} />
          {action}
          <span className="ml-auto">
            <IconButton action={action} label={action} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function StatusDemo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {Object.values(OFFER_STATUSES).map((s) => (
          <StatusBadge key={s.label} status={s} />
        ))}
        <StatusBadge status={OFFER_STATUSES.failed} hint="Timed out after 30 s" />
      </div>
      <div className="flex flex-wrap gap-3">
        {Object.values(OFFER_STATUSES).map((s) => (
          <StatusIcon key={s.label} status={s} />
        ))}
      </div>
    </div>
  );
}

function ShowMoreDemo() {
  const [rows, setRows] = useState(3);
  const [loadingMore, setLoadingMore] = useState(false);
  const more = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setRows((n) => n + 3);
      setLoadingMore(false);
    }, 600);
  };
  return (
    <div className="flex flex-col gap-2">
      <ul className="text-sm">
        {Array.from({ length: rows }, (_, i) => (
          <li key={i} className="border-b py-1.5 last:border-b-0">
            Rate change {i + 1}
          </li>
        ))}
      </ul>
      <ShowMore pages={{ hasMore: rows < 12, loadingMore, moreFailed: false, more }} />
    </div>
  );
}

function ClassNamesDemo() {
  return (
    <div className={cardClass}>
      <p className="font-medium">A card with cardClass</p>
      <input className={inputClass} placeholder="inputClass" />
      <a href="#class-names" className={linkClass}>
        linkClass
      </a>
    </div>
  );
}

function SearchInputDemo() {
  const [kind, setKind] = useState('all');
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <SearchInput
        aria-label="Search providers"
        placeholder="Search providers"
        className="flex-1"
      />
      <NativeSelect
        aria-label="Kind"
        value={kind}
        onChange={(e) => setKind(e.target.value)}
        className="sm:w-40"
        options={[
          { value: 'all', label: 'All kinds' },
          { value: 'savings', label: 'Savings' },
          { value: 'fixed', label: 'Fixed term' },
        ]}
      />
    </div>
  );
}

function DetailListDemo() {
  return (
    <DetailList
      items={[
        { label: 'Slug', value: 'seb' },
        { label: 'Status', value: <StatusBadge status={OFFER_STATUSES.active} /> },
        {
          label: 'Rate page',
          value: (
            <ExternalLink href="https://example.com">
              https://seb.example.se/privat/spara-och-investera/sparkonton/sparkonto
            </ExternalLink>
          ),
        },
        { label: 'Updated', value: <RelativeTime at={ago(190)} /> },
      ]}
    />
  );
}

function DeleteButtonDemo() {
  const [deleted, setDeleted] = useState(0);
  const wait = () => new Promise((resolve) => setTimeout(resolve, 400));
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DeleteButton
        what="rate window"
        warning="Readers no longer see this rate on the bank page."
        delete={wait}
        onDeleted={() => setDeleted((n) => n + 1)}
      />
      <DeleteButton
        what="user"
        warning="The user can no longer sign in."
        delete={wait}
        onDeleted={() => setDeleted((n) => n + 1)}
        iconOnly
      />
      <span className="text-sm text-muted-foreground">Deleted: {deleted}</span>
    </div>
  );
}

function NameField({ id }: { id: string }) {
  return (
    <Field
      label={`Name of user ${id}`}
      hint="Type, then open the other user. The field starts empty."
    >
      <Input />
    </Field>
  );
}

function RouteIdDemo() {
  const [id, setId] = useState('7');
  return (
    <div className="flex flex-col gap-3">
      <FilterButtons
        label="User"
        options={[
          { value: '7', label: 'User 7' },
          { value: '8', label: 'User 8' },
        ]}
        value={id}
        onChange={setId}
      />
      <Routes location={`/users/${id}`}>
        <Route
          path="/users/:id"
          element={<RouteId>{(routeId) => <NameField id={routeId} />}</RouteId>}
        />
      </Routes>
    </div>
  );
}

export const componentDemos: {
  name: string;
  icon: LucideIcon;
  render: ComponentType;
  wide?: boolean;
}[] = [
  { name: 'page-header', icon: LayoutTemplateIcon, render: PageHeaderDemo },
  { name: 'empty-state', icon: InboxIcon, render: EmptyStateDemo },
  { name: 'notice', icon: MessageSquareWarningIcon, render: NoticeDemo },
  { name: 'page-skeleton and load-failed', icon: SquareDashedIcon, render: LoadingDemo },
  { name: 'confirm-dialog', icon: AlertTriangleIcon, render: ConfirmDialogDemo },
  { name: 'responsive-dialog', icon: PanelBottomIcon, render: ResponsiveDialogDemo },
  { name: 'data-table', icon: TableIcon, render: DataTableDemo, wide: true },
  { name: 'filter-buttons', icon: FilterIcon, render: FilterButtonsDemo },
  { name: 'field and form-actions', icon: PencilLineIcon, render: FormDemo },
  { name: 'relative-time', icon: ClockIcon, render: RelativeTimeDemo },
  { name: 'links and section-title', icon: LinkIcon, render: LinksDemo },
  { name: 'action-icon and icon-button', icon: ShapesIcon, render: ActionIconDemo },
  { name: 'status', icon: BadgeCheckIcon, render: StatusDemo },
  { name: 'show-more', icon: ListPlusIcon, render: ShowMoreDemo },
  { name: 'search-input and native-select', icon: TextSearchIcon, render: SearchInputDemo },
  { name: 'detail-list', icon: ListIcon, render: DetailListDemo },
  { name: 'delete-button', icon: Trash2Icon, render: DeleteButtonDemo },
  { name: 'route-id', icon: FingerprintIcon, render: RouteIdDemo },
  { name: 'class-names', icon: CodeIcon, render: ClassNamesDemo },
];
