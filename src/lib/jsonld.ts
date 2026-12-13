import { site } from "@/lib/site";

/** `<` is escaped so a title containing `</script>` cannot end the block early. */
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function originOf(astroSite: URL | undefined): string {
  return (astroSite ?? new URL("https://id-laravel.com/")).href;
}

/** Organization + WebSite, shared by every page so entities stay linked by @id. */
export function siteNodes(origin: string) {
  return [
    {
      "@type": "Organization",
      "@id": `${origin}#organization`,
      name: site.name,
      url: origin,
      logo: {
        "@type": "ImageObject",
        url: new URL("apple-icon-180x180.png", origin).href,
        width: 180,
        height: 180,
      },
      sameAs: [site.github],
    },
    {
      "@type": "WebSite",
      "@id": `${origin}#website`,
      url: origin,
      name: site.name,
      inLanguage: "id",
      publisher: { "@id": `${origin}#organization` },
    },
  ];
}

export function breadcrumbList(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
