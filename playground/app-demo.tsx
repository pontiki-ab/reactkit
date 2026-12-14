import { createTokenStore } from '@yama6a/reactkit/api';
import { LoginPage, RequireToken, useSignOut } from '@yama6a/reactkit/auth';
import { LocaleProvider, type Locale } from '@yama6a/reactkit/locale';
import { EmailPage, EmailsPage, useUnreadMailCount } from '@yama6a/reactkit/mail';
import {
  AppShell,
  ErrorBoundary,
  NotFoundPage,
  setTheme,
  SidebarNav,
  ThemeMenuItems,
  TopBar,
  UserMenu,
  type NavGroup,
} from '@yama6a/reactkit/shell';
import { Badge } from '@yama6a/reactkit/ui/badge';
import { Button } from '@yama6a/reactkit/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@yama6a/reactkit/ui/card';
import { DropdownMenuItem } from '@yama6a/reactkit/ui/dropdown-menu';
import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuBadge,
  SidebarRail,
} from '@yama6a/reactkit/ui/sidebar';
import {
  BoxesIcon,
  ExternalLinkIcon,
  LayoutDashboardIcon,
  MailIcon,
  PackageIcon,
  ShoppingCartIcon,
  Undo2Icon,
  UserRoundIcon,
  UsersIcon,
} from 'lucide-react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { demoMail } from './mail-demo';

// The app demo runs a whole single-page app in memory: the login page, the token gate and the shell.
// The playground shows it in a frame, because the shell takes the whole window.

const APP_NAME = 'Shop';
const THEME_KEY = 'playground.theme';
const tokens = createTokenStore('playground.token');

const NAV: NavGroup[] = [
  { items: [{ path: '/', label: 'Dashboard', icon: LayoutDashboardIcon }] },
  {
    label: 'Sales',
    items: [
      {
        path: '/orders',
        label: 'Orders',
        icon: ShoppingCartIcon,
        badge: <SidebarMenuBadge aria-label="4 new orders">4</SidebarMenuBadge>,
      },
      { path: '/orders/returns', label: 'Returns', icon: Undo2Icon },
      { path: '/products', label: 'Products', icon: PackageIcon },
    ],
  },
  { label: 'People', items: [{ path: '/customers', label: 'Customers', icon: UsersIcon }] },
];

function navWithMail(unread: number): NavGroup[] {
  const badge =
    unread > 0 ? (
      <SidebarMenuBadge aria-label={`${unread} unread emails`}>{unread}</SidebarMenuBadge>
    ) : undefined;
  return [...NAV, { items: [{ path: '/mail', label: 'Mail', icon: MailIcon, badge }] }];
}

const ORDERS = [
  { id: 'A-1042', customer: 'Anna Schmidt', total: '1 250 kr', status: 'Paid' },
  { id: 'A-1041', customer: 'Erik Lund', total: '480 kr', status: 'Shipped' },
  { id: 'A-1040', customer: 'Maria Berg', total: '2 990 kr', status: 'Paid' },
];

function AppSidebar() {
  const signOut = useSignOut(tokens, async () => undefined);
  const unread = useUnreadMailCount(demoMail.api);
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <span className="flex items-center gap-2 px-2 py-1.5 font-heading font-semibold">
          <BoxesIcon className="size-4 shrink-0" />
          <span className="group-data-[collapsible=icon]:hidden">{APP_NAME}</span>
        </span>
      </SidebarHeader>
      <SidebarNav groups={navWithMail(unread)} />
      <SidebarFooter>
        <UserMenu name="Anna Schmidt" email="anna@example.test" detail="Admin" onSignOut={signOut}>
          <DropdownMenuItem>
            <UserRoundIcon />
            Your account
          </DropdownMenuItem>
          <ThemeMenuItems storageKey={THEME_KEY} />
        </UserMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

function OrdersPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-heading text-2xl font-semibold">Orders</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCartIcon className="size-4" />
            Latest orders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {ORDERS.map((order) => (
              <li key={order.id} className="flex items-center gap-3 py-2 text-sm">
                <span className="min-w-0 flex-1 truncate font-medium">{order.customer}</span>
                <span className="text-muted-foreground tabular-nums">{order.total}</span>
                <Badge variant={order.status === 'Paid' ? 'success' : 'info'}>{order.status}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function DemoApp({ start }: { start: string }) {
  return (
    <MemoryRouter initialEntries={[start]}>
      <Routes>
        <Route
          path="/login"
          element={
            <LoginPage
              clientId="playground.apps.googleusercontent.com"
              tokens={tokens}
              signIn={async () => 'playground-token'}
              appName={APP_NAME}
              title="Shop admin"
              logo={
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <BoxesIcon className="size-6" />
                </span>
              }
              footer={
                <a
                  href="#privacy"
                  className="text-sm text-primary underline-offset-4 hover:underline"
                >
                  Privacy policy
                </a>
              }
            />
          }
        />
        <Route element={<RequireToken tokens={tokens} />}>
          <Route
            element={
              <AppShell
                sidebar={<AppSidebar />}
                topBar={
                  <TopBar
                    title={APP_NAME}
                    actions={
                      <Button variant="ghost" size="sm" asChild>
                        <a href="#site">
                          View site
                          <ExternalLinkIcon />
                        </a>
                      </Button>
                    }
                  />
                }
              />
            }
          >
            <Route path="/" element={<OrdersPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/mail" element={<EmailsPage mail={demoMail} />} />
            <Route path="/mail/:id" element={<EmailPage mail={demoMail} />} />
            <Route path="*" element={<NotFoundPage appName={APP_NAME} />} />
          </Route>
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

// startAppDemo sets the theme and the token before the first render. ?page=login starts signed out,
// ?page=shell signed in, and ?page=mail signed in on the inbox.
export function startAppDemo(page: string, dark: boolean) {
  setTheme(THEME_KEY, dark ? 'dark' : 'light');
  if (page === 'login') tokens.clearToken();
  else tokens.setToken('playground-token');
}

const START: Record<string, string> = { login: '/login', mail: '/mail' };

export function AppDemoPage({ page, locale }: { page: string; locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <ErrorBoundary>
        <DemoApp start={START[page] ?? '/orders'} />
      </ErrorBoundary>
    </LocaleProvider>
  );
}
