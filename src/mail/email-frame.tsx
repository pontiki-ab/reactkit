// An email expects a white page, so the style text uses fixed colours and no theme token.
const STYLE =
  'body{font:14px/1.5 system-ui,sans-serif;margin:12px;color:#111;background:#fff;overflow-wrap:anywhere}img{max-width:100%;height:auto}blockquote{margin:0 0 0 4px;padding-left:12px;border-left:3px solid #ccc;color:#555}';

const HEIGHTS = { tall: 'h-[60vh]', short: 'h-48' };

export function frameDocument(html: string): string {
  return `<!doctype html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<base target="_blank">
<style>${STYLE}</style>
</head><body>${html}</body></html>`;
}

// EmailFrame shows the HTML of an email in a sandboxed frame without scripts. Links open in a new tab.
export function EmailFrame({
  html,
  title,
  size,
}: {
  html: string;
  title: string;
  size: keyof typeof HEIGHTS;
}) {
  return (
    <iframe
      title={title}
      sandbox="allow-popups allow-popups-to-escape-sandbox"
      referrerPolicy="no-referrer"
      srcDoc={frameDocument(html)}
      className={`${HEIGHTS[size]} w-full rounded-lg border bg-white`}
    />
  );
}
