import { useState, type ComponentType } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@yama6a/reactkit/ui/alert-dialog';
import { Avatar, AvatarFallback } from '@yama6a/reactkit/ui/avatar';
import { Badge } from '@yama6a/reactkit/ui/badge';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@yama6a/reactkit/ui/breadcrumb';
import { Button } from '@yama6a/reactkit/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@yama6a/reactkit/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@yama6a/reactkit/ui/chart';
import { Checkbox } from '@yama6a/reactkit/ui/checkbox';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@yama6a/reactkit/ui/collapsible';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@yama6a/reactkit/ui/command';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@yama6a/reactkit/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@yama6a/reactkit/ui/drawer';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@yama6a/reactkit/ui/dropdown-menu';
import { Input } from '@yama6a/reactkit/ui/input';
import { Label } from '@yama6a/reactkit/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@yama6a/reactkit/ui/popover';
import { Progress } from '@yama6a/reactkit/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@yama6a/reactkit/ui/select';
import { useLocale } from '@yama6a/reactkit/locale';
import { MarkdownView, articleBodyClass } from '@yama6a/reactkit/markdown';
import { Separator } from '@yama6a/reactkit/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@yama6a/reactkit/ui/sheet';
import { Skeleton } from '@yama6a/reactkit/ui/skeleton';
import { Switch } from '@yama6a/reactkit/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@yama6a/reactkit/ui/tabs';
import { tabsClass, tabsListVariants, tabsTriggerClass } from '@yama6a/reactkit/ui/tabs-variants';
import { Textarea } from '@yama6a/reactkit/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@yama6a/reactkit/ui/tooltip';
import {
  AppWindowIcon,
  BarChart3Icon,
  BellIcon,
  CheckSquareIcon,
  ChevronsUpDownIcon,
  CircleUserIcon,
  CommandIcon,
  CreditCardIcon,
  EllipsisIcon,
  FileTextIcon,
  FolderTreeIcon,
  GaugeIcon,
  InfoIcon,
  LayoutTemplateIcon,
  ListIcon,
  LoaderIcon,
  LogInIcon,
  MailIcon,
  MenuIcon,
  MessageSquareIcon,
  MinusIcon,
  MousePointerClickIcon,
  PanelBottomIcon,
  PanelLeftIcon,
  PanelRightIcon,
  PencilIcon,
  SquareStackIcon,
  TagIcon,
  TextCursorInputIcon,
  ToggleRightIcon,
  Trash2Icon,
  TypeIcon,
  type LucideIcon,
  PanelTopIcon,
  SearchXIcon,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import { toast } from 'sonner';

const tones = ['neutral', 'info', 'success', 'warning', 'danger', 'violet'] as const;

const chartData = [
  { day: 'Mon', runs: 12, failed: 1 },
  { day: 'Tue', runs: 18, failed: 3 },
  { day: 'Wed', runs: 9, failed: 0 },
  { day: 'Thu', runs: 21, failed: 2 },
  { day: 'Fri', runs: 15, failed: 4 },
];

const chartConfig = {
  runs: { label: 'Runs', color: 'var(--chart-1)' },
  failed: { label: 'Failed', color: 'var(--chart-2)' },
} satisfies ChartConfig;

// A flag sets its own height and keeps its 16:10 shape inside a button.
function SwedishFlag() {
  return (
    <svg
      viewBox="0 0 16 10"
      className="h-3.5 w-auto rounded-xs border border-border"
      aria-hidden="true"
    >
      <rect width="16" height="10" fill="#006aa7" />
      <rect x="5" width="2" height="10" fill="#fecc02" />
      <rect y="4" width="16" height="2" fill="#fecc02" />
    </svg>
  );
}

function ButtonDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Button>
        <PencilIcon />
        Default
      </Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">
        <Trash2Icon />
        Delete
      </Button>
      <Button variant="link">Link</Button>
      <Button
        loading={loading}
        onClick={() => {
          setLoading(true);
          setTimeout(() => setLoading(false), 1500);
        }}
      >
        Save
      </Button>
      <Button loading>Loading</Button>
      <Button variant="outline">
        <SwedishFlag />
        Svenska
      </Button>
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      {tones.map((tone) => (
        <Badge key={tone} variant={tone}>
          {tone}
        </Badge>
      ))}
      <Badge>3</Badge>
      <Badge variant="outline">outline</Badge>
    </div>
  );
}

function CardDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Mortgage rates</CardTitle>
        <CardDescription>Updated 3 hours ago</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">Average 3-month rate: 3,14 %</CardContent>
      <CardFooter>
        <Button size="sm" variant="outline">
          Details
        </Button>
      </CardFooter>
    </Card>
  );
}

function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Banks</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Nordea</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function FormDemo() {
  return (
    <div className="grid gap-3">
      <div className="grid gap-1.5">
        <Label htmlFor="demo-email">Email</Label>
        <Input id="demo-email" type="email" placeholder="name@example.com" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="demo-invalid">Invalid field</Label>
        <Input id="demo-invalid" aria-invalid defaultValue="not an email" />
      </div>
    </div>
  );
}

function TextareaDemo() {
  return (
    <div className="grid gap-3">
      <Textarea aria-label="Note" defaultValue={'Grows with its text.\nLine 2\nLine 3\nLine 4'} />
      <Textarea aria-label="Message" rows={6} placeholder="6 rows, set by the rows attribute" />
    </div>
  );
}

function CheckboxDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="demo-checkbox" defaultChecked />
      <Label htmlFor="demo-checkbox">Send a daily summary</Label>
    </div>
  );
}

function SwitchDemo() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="demo-switch" defaultChecked />
      <Label htmlFor="demo-switch">Alerts on</Label>
      <Switch id="demo-switch-off" className="ml-4" />
      <Label htmlFor="demo-switch-off">Weekly summary off</Label>
    </div>
  );
}

function SelectDemo() {
  return (
    <Select>
      <SelectTrigger aria-label="Bank" className="w-56">
        <SelectValue placeholder="Choose a bank" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="nordea">Nordea</SelectItem>
        <SelectItem value="seb">SEB</SelectItem>
        <SelectItem value="swedbank">Swedbank</SelectItem>
      </SelectContent>
    </Select>
  );
}

function TabsDemo() {
  return (
    <Tabs defaultValue="rates">
      <TabsList>
        <TabsTrigger value="rates">Rates</TabsTrigger>
        <TabsTrigger value="history">History</TabsTrigger>
      </TabsList>
      <TabsContent value="rates">The current list rates of every bank.</TabsContent>
      <TabsContent value="history">The rates of the last 12 months.</TabsContent>
    </Tabs>
  );
}

// A row of tab links as a server component renders it, with the classes of ui/tabs-variants.
function TabLinksDemo() {
  return (
    <div data-orientation="horizontal" className={tabsClass}>
      <nav className={tabsListVariants()}>
        <a href="#rates" data-active aria-current="page" className={tabsTriggerClass}>
          Rates
        </a>
        <a href="#history" className={tabsTriggerClass}>
          History
        </a>
      </nav>
    </div>
  );
}

function TooltipDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button size="icon" variant="outline" aria-label="Info">
            <InfoIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Updated 2026-12-12 at 14:05. A long tooltip wraps at the maximum width instead of running
          off the screen.
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">List rate</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p className="font-semibold">List rate</p>
          <p className="text-muted-foreground">The rate a bank publishes before any discount.</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="font-medium">Rate history</p>
        <p className="text-muted-foreground">3,14 % on 2026-12-12</p>
      </PopoverContent>
    </Popover>
  );
}

function DropdownDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48">
        <DropdownMenuLabel>Run</DropdownMenuLabel>
        <DropdownMenuItem>
          <PencilIcon />
          Edit
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2Icon />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename the run</DialogTitle>
          <DialogDescription>The new name shows in every list.</DialogDescription>
        </DialogHeader>
        <Input aria-label="Name" defaultValue="Nightly crawl" />
        <DialogFooter showCloseButton>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <Trash2Icon />
          Delete run
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete the run?</AlertDialogTitle>
          <AlertDialogDescription>This removes the run and its 120 results.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Run details</SheetTitle>
          <SheetDescription>Started 2026-12-12 at 03:00, took 4 minutes.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}

function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Nordea, 3 months</DrawerTitle>
          <DrawerDescription>List rate 3,14 %, average rate 2,98 %.</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  );
}

function CommandDemo() {
  return (
    <Command className="rounded-lg border">
      <CommandInput placeholder="Search a bank" />
      <CommandList>
        <CommandEmpty>No bank found.</CommandEmpty>
        <CommandGroup heading="Banks">
          <CommandItem>Nordea</CommandItem>
          <CommandItem>SEB</CommandItem>
          <CommandItem>Swedbank</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function CollapsibleDemo() {
  return (
    <Collapsible className="grid gap-2">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="justify-start">
          <ChevronsUpDownIcon />
          Show the raw response
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md bg-muted p-2 font-mono text-xs">
        {'{ "rate": 3.14 }'}
      </CollapsibleContent>
    </Collapsible>
  );
}

function AvatarDemo() {
  return (
    <div className="flex items-center gap-2">
      <Avatar size="sm">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BK</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>CM</AvatarFallback>
      </Avatar>
    </div>
  );
}

function ProgressDemo() {
  return <Progress value={60} aria-label="Crawl progress" />;
}

// The second row is a top bar: a separator with its own height sits centred next to a taller button.
function SeparatorDemo() {
  return (
    <div className="grid gap-3">
      <div className="flex h-5 items-center gap-3 text-sm">
        <span>Rates</span>
        <Separator orientation="vertical" />
        <span>Banks</span>
        <Separator orientation="vertical" />
        <span>History</span>
      </div>
      <div className="flex items-center gap-1 rounded-lg border px-2 py-1 text-sm">
        <Button size="icon" variant="ghost" aria-label="Menu">
          <MenuIcon />
        </Button>
        <Separator orientation="vertical" className="mx-1 h-5" />
        <span className="font-medium">Admin</span>
      </div>
    </div>
  );
}

function SkeletonDemo() {
  return (
    <div className="grid gap-2">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

function SonnerDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.success('Saved the run')}>
        Success toast
      </Button>
      <Button variant="outline" onClick={() => toast.error('The crawl failed')}>
        Error toast
      </Button>
    </div>
  );
}

function ChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="h-48 w-full">
      <BarChart data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="runs" fill="var(--color-runs)" radius={4} />
        <Bar dataKey="failed" fill="var(--color-failed)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}

const REPORT = `## Root cause

The **crawler** of SEB timed out after 30 s. See [the run log](https://example.com/runs/42).

- Retried 3 times
- Last answer: \`503 Service Unavailable\`

| Bank | Rate |
| ---- | ---- |
| SEB  | 2.5  |
`;

function MarkdownDemo() {
  return <MarkdownView source={REPORT} />;
}

// renderMarkdown of markdown/server runs on a server, so the demo holds HTML of the kind it writes.
const ARTICLE_HTML = `<p>The Riksbank cut its policy rate to <strong>1.75 %</strong>. Most banks follow within a week.</p>
<h2>What changes for savers</h2>
<ul><li>Variable rates fall first.</li><li>Fixed terms keep their rate until they end.</li></ul>
<blockquote>Compare the rates on <a href="#article-body">the savings page</a> before you move money.</blockquote>
<table><thead><tr><th>Bank</th><th>Before</th><th>After</th></tr></thead>
<tbody><tr><td>SEB</td><td>2.50 %</td><td>2.25 %</td></tr><tr><td>Nordea</td><td>2.35 %</td><td>2.10 %</td></tr></tbody></table>`;

function ArticleBodyDemo() {
  return <div className={articleBodyClass} dangerouslySetInnerHTML={{ __html: ARTICLE_HTML }} />;
}

// AppFrame shows the app demo of app-demo.tsx in a frame, in the locale and theme of the playground.
function AppFrame({ page, title }: { page: string; title: string }) {
  const locale = useLocale();
  const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  const src = `?page=${page}&locale=${locale}&theme=${theme}`;
  return (
    <div className="flex flex-col gap-2">
      <iframe key={src} src={src} title={title} className="h-[560px] w-full rounded-lg border" />
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        className="text-sm text-primary hover:underline"
      >
        Open in a new tab
      </a>
    </div>
  );
}

function LoginPageDemo() {
  return <AppFrame page="login" title="LoginPage" />;
}

function AppShellDemo() {
  return <AppFrame page="shell" title="AppShell" />;
}

function MailDemo() {
  return <AppFrame page="mail" title="EmailsPage and EmailPage" />;
}

function SiteLayoutDemo() {
  return <AppFrame page="site" title="SiteHeader and SiteFooter" />;
}

function SiteNotFoundDemo() {
  return <AppFrame page="site-404" title="SiteNotFound" />;
}

function SidebarDemo() {
  return (
    <p className="text-sm text-muted-foreground">
      The navigation of this page is the sidebar. Below 768 px it opens as a sheet from the button
      in the top bar.
    </p>
  );
}

// A wide demo spans both columns on a desktop.
export const demos: { name: string; icon: LucideIcon; render: ComponentType; wide?: boolean }[] = [
  { name: 'button', icon: MousePointerClickIcon, render: ButtonDemo },
  { name: 'badge', icon: TagIcon, render: BadgeDemo },
  { name: 'card', icon: CreditCardIcon, render: CardDemo },
  { name: 'breadcrumb', icon: FolderTreeIcon, render: BreadcrumbDemo },
  { name: 'input and label', icon: TextCursorInputIcon, render: FormDemo },
  { name: 'textarea', icon: TypeIcon, render: TextareaDemo },
  { name: 'checkbox', icon: CheckSquareIcon, render: CheckboxDemo },
  { name: 'switch', icon: ToggleRightIcon, render: SwitchDemo },
  { name: 'select', icon: ListIcon, render: SelectDemo },
  { name: 'tabs', icon: SquareStackIcon, render: TabsDemo },
  { name: 'tabs-variants', icon: SquareStackIcon, render: TabLinksDemo },
  { name: 'tooltip', icon: InfoIcon, render: TooltipDemo },
  { name: 'popover', icon: MessageSquareIcon, render: PopoverDemo },
  { name: 'dropdown-menu', icon: EllipsisIcon, render: DropdownDemo },
  { name: 'dialog', icon: AppWindowIcon, render: DialogDemo },
  { name: 'alert-dialog', icon: Trash2Icon, render: AlertDialogDemo },
  { name: 'sheet', icon: PanelRightIcon, render: SheetDemo },
  { name: 'drawer', icon: PanelBottomIcon, render: DrawerDemo },
  { name: 'command', icon: CommandIcon, render: CommandDemo },
  { name: 'collapsible', icon: ChevronsUpDownIcon, render: CollapsibleDemo },
  { name: 'avatar', icon: CircleUserIcon, render: AvatarDemo },
  { name: 'progress', icon: GaugeIcon, render: ProgressDemo },
  { name: 'separator', icon: MinusIcon, render: SeparatorDemo },
  { name: 'skeleton', icon: LoaderIcon, render: SkeletonDemo },
  { name: 'sonner', icon: BellIcon, render: SonnerDemo },
  { name: 'chart', icon: BarChart3Icon, render: ChartDemo },
  { name: 'sidebar', icon: PanelLeftIcon, render: SidebarDemo },
  { name: 'markdown', icon: FileTextIcon, render: MarkdownDemo },
  { name: 'article-body', icon: FileTextIcon, render: ArticleBodyDemo },
  { name: 'LoginPage', icon: LogInIcon, render: LoginPageDemo, wide: true },
  { name: 'AppShell', icon: LayoutTemplateIcon, render: AppShellDemo, wide: true },
  { name: 'mail', icon: MailIcon, render: MailDemo, wide: true },
  { name: 'SiteHeader and SiteFooter', icon: PanelTopIcon, render: SiteLayoutDemo, wide: true },
  { name: 'SiteNotFound', icon: SearchXIcon, render: SiteNotFoundDemo, wide: true },
];
