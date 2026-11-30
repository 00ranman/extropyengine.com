import { site, socials } from "@/content/site";

const origin =
  typeof window !== "undefined" && window.location?.origin
    ? window.location.origin
    : import.meta.env.VITE_PUBLIC_HOSTNAME
      ? `https://${import.meta.env.VITE_PUBLIC_HOSTNAME}`
      : "https://extropyengine.com";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#site`,
        name: site.name,
        url: origin,
        description: site.description,
        inLanguage: "en-US",
        publisher: { "@id": `${origin}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: site.person,
        alternateName: ["Lladnaros", site.palindrome],
        url: origin,
        jobTitle: "Writer, musician, systems researcher",
        sameAs: socials.map((s) => s.href),
      },
      {
        "@type": "MusicGroup",
        "@id": `${origin}/#lladnaros`,
        name: "Lladnaros",
        url: `${origin}/#music`,
        genre: ["Experimental", "Electronic", "Glitch", "Post-punk", "Alternative hip hop"],
        description:
          "Randall Gossett as Lladnaros. Electronics, glitch, post-punk hop, circus when the tent goes up. Systems theory as a show — not a single lane.",
        member: { "@id": `${origin}/#person` },
      },
      {
        "@type": "Organization",
        "@id": `${origin}/#org`,
        name: "Extropy Engine",
        url: origin,
        logo: `${origin}/favicon.svg`,
        description:
          "A free, open protocol that turns everyday help into a public record. Anyone anywhere can start their own pocket from the spec.",
        sameAs: socials.map((s) => s.href),
      },
      {
        "@type": "Service",
        "@id": `${origin}/#service`,
        name: "Extropy Engine",
        description: "A free, open protocol that turns everyday help into a public record",
        provider: { "@id": `${origin}/#person` },
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}