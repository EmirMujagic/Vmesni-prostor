export default function sitemap() {
  const base = "https://www.vmesniprostor.com";
  const routes = [
    "",
    "/blog",
    "/storitve",
    "/o-meni",
    "/kontakt",
    "/pravno-obvestilo",
    "/politika-zasebnosti-in-piskotki",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
