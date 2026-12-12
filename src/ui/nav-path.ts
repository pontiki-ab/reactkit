// activePath returns the longest of paths that covers pathname, so /news/tags wins over /news on
// /news/tags/12. A path covers itself and its subpages. / covers only the home page, because no path
// starts with //. SidebarNav of shell and SiteHeader of sitelayout both mark their menu with it.
export function activePath(pathname: string, paths: string[]): string | undefined {
  const covers = (path: string) => pathname === path || pathname.startsWith(`${path}/`);
  return paths.filter(covers).sort((a, b) => b.length - a.length)[0];
}
