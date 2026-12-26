import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery — Rooms Near Punarjani Gardens",
  description:
    "Real photos of THE VINES ROOMS in Thiruvilwamala — exterior, AC rooms, dining space, parking, Sree Vilwadrinatha Temple & Kuthampully.",
  alternates: {
    canonical: "https://thevinesrooms.com/gallery",
  },
  openGraph: {
    title: "Gallery — Rooms Near Punarjani Gardens | THE VINES ROOMS",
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
    title: "Gallery — Rooms Near Punarjani Gardens | THE VINES ROOMS",
    description:
      "Real photos of THE VINES ROOMS in Thiruvilwamala — exterior, AC rooms, dining space, parking & nearby landmarks.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
