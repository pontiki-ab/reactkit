import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import type { Locale } from '@yama6a/reactkit/locale';
import { App } from './App';
import { AppDemoPage, startAppDemo } from './app-demo';
import './index.css';

const params = new URLSearchParams(window.location.search);
const page = params.get('page');
const locale = (params.get('locale') as Locale | null) ?? 'en';
if (page) startAppDemo(page, params.get('theme') === 'dark');

createRoot(document.getElementById('root')!).render(
  <StrictMode>{page ? <AppDemoPage page={page} locale={locale} /> : <App />}</StrictMode>,
);
