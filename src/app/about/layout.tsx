import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Our Lodge in Thiruvilwamala",
  description:
    "7-room lodge in Thiruvilwamala on Pazhayannur Highway opposite Punarjani Gardens 2nd Gate. Private AC rooms, 24/7 security, parking & homestyle dining.",
  alternates: {
    canonical: "https://thevinesrooms.com/about",
  },
  openGraph: {
    title: "About Our Lodge in Thiruvilwamala | THE VINES ROOMS",
    description:
      "7-room lodge in Thiruvilwamala on Pazhayannur Highway opposite Punarjani Gardens 2nd Gate. Private AC rooms, 24/7 security, parking & homestyle dining.",
    url: "https://thevinesrooms.com/about",
    images: [
      {
        url: "/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg",
        width: 1200,
        height: 800,
        alt: "THE VINES ROOMS exterior along Pazhayannur Highway, Thiruvilwamala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Our Lodge in Thiruvilwamala | THE VINES ROOMS",
    description:
      "7-room lodge in Thiruvilwamala opposite Punarjani Gardens 2nd Gate with private AC rooms, security & homestyle dining.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://thevinesrooms.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
        item: "https://thevinesrooms.com/about",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
