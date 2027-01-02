import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photos — Rooms in Thiruvilwamala",
  description:
    "Real photos of THE VINES ROOMS in Thiruvilwamala — exterior, AC rooms, dining space, parking, Sree Vilwadrinatha Temple & Kuthampully.",
  alternates: {
    canonical: "https://thevinesrooms.com/gallery",
  },
  openGraph: {
    title: "Photos — Rooms in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Real photos of THE VINES ROOMS in Thiruvilwamala — exterior, AC rooms, dining space, parking, Sree Vilwadrinatha Temple & Kuthampully.",
    url: "https://thevinesrooms.com/gallery",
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
    title: "Photos — Rooms in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Real photos of THE VINES ROOMS in Thiruvilwamala — exterior, AC rooms, dining space, parking & nearby landmarks.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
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
        name: "Gallery",
        item: "https://thevinesrooms.com/gallery",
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
