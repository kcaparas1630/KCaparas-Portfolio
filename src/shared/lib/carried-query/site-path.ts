const thisSite = "https://this.site";

export function isSitePath(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}

export function withCarriedQuery(href: string, query: string): string {
  if (query === "" || !isSitePath(href)) return href;

  const url = new URL(href, thisSite);

  for (const [name, value] of new URLSearchParams(query)) {
    url.searchParams.set(name, value);
  }

  return `${url.pathname}${url.search}${url.hash}`;
}
