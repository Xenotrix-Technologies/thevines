import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Directions in Thiruvilwamala",
  description:
    "Contact THE VINES ROOMS opposite 2nd Gate, Punarjani Gardens, Pazhayannur Highway, Thiruvilwamala 680588. Call +91 79944 31227, get directions or WhatsApp.",
  alternates: {
    canonical: "https://thevinesrooms.com/contact",
  },
  openGraph: {
    title: "Contact & Directions in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Contact THE VINES ROOMS opposite 2nd Gate, Punarjani Gardens, Pazhayannur Highway, Thiruvilwamala 680588. Call +91 79944 31227, get directions or WhatsApp.",
    url: "https://thevinesrooms.com/contact",
    images: [
      {
        url: "/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg",
        width: 1200,
        height: 800,
        alt: "THE VINES ROOMS exterior facade opposite Punarjani Gardens, Thiruvilwamala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Directions in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Contact THE VINES ROOMS opposite 2nd Gate, Punarjani Gardens, Pazhayannur Highway, Thiruvilwamala 680588.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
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
        name: "Contact",
        item: "https://thevinesrooms.com/contact",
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
