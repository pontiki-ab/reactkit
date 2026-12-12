import { useState } from 'react';
import { PageTitleProvider } from '@yama6a/reactkit/components/page-header';
import { LocaleProvider, type Locale } from '@yama6a/reactkit/locale';
import { Button } from '@yama6a/reactkit/ui/button';
import { cn } from '@yama6a/reactkit/ui/cn';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@yama6a/reactkit/ui/sidebar';
import { Toaster } from '@yama6a/reactkit/ui/sonner';
import { TooltipProvider } from '@yama6a/reactkit/ui/tooltip';
import { BoxesIcon, MoonIcon, SunIcon } from 'lucide-react';
import { MemoryRouter } from 'react-router-dom';
import { componentDemos } from './component-demos';
import { demos } from './demos';

const params = new URLSearchParams(window.location.search);
const locales: Locale[] = ['en', 'de', 'sv'];
const groups = [
  { label: 'ui', demos },
  { label: 'components', demos: componentDemos },
];
const allDemos = [...demos, ...componentDemos];

function slug(name: string) {
  return name.replaceAll(' ', '-');
}

export function App() {
  const [dark, setDark] = useState(params.get('theme') === 'dark');
  const [locale, setLocale] = useState<Locale>((params.get('locale') as Locale | null) ?? 'en');
  document.documentElement.classList.toggle('dark', dark);

  return (
    <LocaleProvider locale={locale}>
      <PageTitleProvider appName="reactkit playground">
        <MemoryRouter>
          <TooltipProvider>
            <SidebarProvider>
              <Sidebar collapsible="icon">
                <SidebarHeader>
                  <div className="flex items-center gap-2 px-2 py-1 font-heading font-semibold">
                    <BoxesIcon className="size-4 shrink-0" />
                    <span className="group-data-[collapsible=icon]:hidden">reactkit</span>
                  </div>
                </SidebarHeader>
                <SidebarContent>
                  {groups.map((group) => (
                    <SidebarGroup key={group.label}>
                      <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                      <SidebarMenu>
                        {group.demos.map(({ name, icon: Icon }) => (
                          <SidebarMenuItem key={name}>
                            <SidebarMenuButton asChild tooltip={name}>
                              <a href={`#${slug(name)}`}>
                                <Icon />
                                <span>{name}</span>
                              </a>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </SidebarGroup>
                  ))}
                </SidebarContent>
                <SidebarRail />
              </Sidebar>
              <SidebarInset>
                <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background px-4 py-2">
                  <SidebarTrigger />
                  <h1 className="font-heading text-lg font-semibold">reactkit playground</h1>
                  <div className="ml-auto flex items-center gap-1">
                    {locales.map((l) => (
                      <Button
                        key={l}
                        size="sm"
                        variant={l === locale ? 'secondary' : 'ghost'}
                        onClick={() => setLocale(l)}
                      >
                        {l}
                      </Button>
                    ))}
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label="Switch the colour theme"
                      onClick={() => setDark(!dark)}
                    >
                      {dark ? <SunIcon /> : <MoonIcon />}
                    </Button>
                  </div>
                </header>
                <main className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-2">
                  {allDemos.map(({ name, icon: Icon, render: Demo, wide }) => (
                    <section
                      key={name}
                      id={slug(name)}
                      className={cn(
                        'min-w-0 scroll-mt-16 rounded-xl border bg-card p-4',
                        wide && 'lg:col-span-2',
                      )}
                    >
                      <h2 className="mb-3 flex items-center gap-2 font-heading text-sm font-semibold">
                        <Icon className="size-4 text-muted-foreground" />
                        {name}
                      </h2>
                      <Demo />
                    </section>
                  ))}
                </main>
              </SidebarInset>
            </SidebarProvider>
            <Toaster theme={dark ? 'dark' : 'light'} closeButton />
          </TooltipProvider>
        </MemoryRouter>
      </PageTitleProvider>
    </LocaleProvider>
  );
}
