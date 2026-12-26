import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Directions, Pazhayannur",
  description:
    "Contact THE VINES ROOMS opposite 2nd Gate, Punarjani Gardens, Pazhayannur, Thiruvilwamala 680588. Call +91 79944 31227, get map directions or WhatsApp.",
  alternates: {
    canonical: "https://thevinesrooms.com/contact",
  },
  openGraph: {
    title: "Contact & Directions, Pazhayannur | THE VINES ROOMS",
    description:
      "Contact THE VINES ROOMS opposite 2nd Gate, Punarjani Gardens, Pazhayannur, Thiruvilwamala 680588. Call +91 79944 31227, get map directions or WhatsApp.",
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
    title: "Contact & Directions, Pazhayannur | THE VINES ROOMS",
    description:
      "Contact THE VINES ROOMS opposite 2nd Gate, Punarjani Gardens, Pazhayannur, Thiruvilwamala 680588.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
