import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import type { Locale } from '@yama6a/reactkit/locale';
import { App } from './App';
import { AppDemoPage, startAppDemo } from './app-demo';
import { SiteDemoPage } from './site-demo';
import './index.css';

const params = new URLSearchParams(window.location.search);
const page = params.get('page');
const locale = (params.get('locale') as Locale | null) ?? 'en';
const isSite = page?.startsWith('site') ?? false;
if (isSite) document.documentElement.classList.toggle('dark', params.get('theme') === 'dark');
else if (page) startAppDemo(page, params.get('theme') === 'dark');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isSite ? (
      <SiteDemoPage page={page!} locale={locale} />
    ) : page ? (
      <AppDemoPage page={page} locale={locale} />
    ) : (
      <App />
    )}
  </StrictMode>,
);
