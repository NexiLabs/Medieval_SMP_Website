export function pageMeta(title: string, description: string) {
  return {
    title: `${title} | Medieval_SMP`,
    description,
    openGraph: {
      title,
      description,
      siteName: "Medieval_SMP",
      type: "website",
    },
  };
}
