import type { Metadata } from "next";
import { ROOMS } from "@/data/hotelData";

export const metadata: Metadata = {
  title: "Best Rooms & Tariff in Thiruvilwamala",
  description:
    "Compare the best AC rooms in Thiruvilwamala: Standard Double (₹1,750), Premium Balcony (₹2,250) & Family Executive (₹3,000). Direct no-commission rates.",
  alternates: {
    canonical: "https://thevinesrooms.com/rooms",
  },
  openGraph: {
    title: "Best Rooms & Tariff in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Compare the best AC rooms in Thiruvilwamala: Standard Double (₹1,750), Premium Balcony (₹2,250) & Family Executive (₹3,000). Direct no-commission rates.",
    url: "https://thevinesrooms.com/rooms",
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
    title: "Best Rooms & Tariff in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Standard Double (₹1,750), Premium Balcony (₹2,250) & Executive Family Rooms (₹3,000) in Thiruvilwamala opposite Punarjani Gardens.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
};

export default function RoomsLayout({ children }: { children: React.ReactNode }) {
  const roomsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
            name: "Rooms",
            item: "https://thevinesrooms.com/rooms",
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "AC Rooms at THE VINES ROOMS, Thiruvilwamala",
        itemListElement: ROOMS.map((room, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `https://thevinesrooms.com/rooms/${room.slug}`,
          name: `${room.name} in Thiruvilwamala`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roomsSchema) }}
      />
      {children}
    </>
  );
}
