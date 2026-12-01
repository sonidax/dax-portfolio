import { siteConfig } from "@/content/site";

export function JsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const sameAs: string[] = [siteConfig.linkedin];
  if (siteConfig.instagram) {
    sameAs.push(`https://instagram.com/${siteConfig.instagram}`);
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: "Founder, Vertex360",
        url: siteUrl,
        sameAs,
      },
      {
        "@type": "Organization",
        name: "Vertex360",
        url: siteUrl,
        founder: {
          "@type": "Person",
          name: siteConfig.name,
        },
        location: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Ahmedabad",
            addressCountry: "IN",
          },
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
