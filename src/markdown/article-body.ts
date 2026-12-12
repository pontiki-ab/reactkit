// articleBodyClass styles the HTML that renderMarkdown of markdown/server writes, on the element that
// holds it. A table scrolls inside the article on a narrow screen instead of widening the page.
export const articleBodyClass = [
  'flex flex-col gap-4 text-base leading-relaxed text-foreground',
  '[&_h2]:mt-4 [&_h2]:text-xl [&_h2]:font-semibold',
  '[&_h3]:mt-2 [&_h3]:text-lg [&_h3]:font-semibold',
  '[&_h4]:font-semibold',
  '[&_a]:text-primary-hover [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground',
  '[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_li]:mt-1',
  '[&_blockquote]:border-l-4 [&_blockquote]:border-border [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground',
  '[&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:text-sm',
  '[&_th]:border-b [&_th]:border-border [&_th]:bg-muted [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold',
  '[&_td]:border-b [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_td]:whitespace-nowrap',
  '[&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:text-sm',
  '[&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-muted [&_pre]:p-4 [&_pre_code]:p-0',
  '[&_hr]:border-border',
].join(' ');
