import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rooms & Tariff in Thiruvilwamala",
  description:
    "Standard Double (₹1,750), Premium (₹2,250) & Executive Rooms (₹3,000) in Thiruvilwamala opposite Punarjani Gardens. AC, Wi-Fi, parking & WhatsApp booking.",
  alternates: {
    canonical: "https://thevinesrooms.com/rooms",
  },
  openGraph: {
    title: "Rooms & Tariff in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Standard Double (₹1,750), Premium (₹2,250) & Executive Rooms (₹3,000) in Thiruvilwamala opposite Punarjani Gardens. AC, Wi-Fi, parking & WhatsApp booking.",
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
    title: "Rooms & Tariff in Thiruvilwamala | THE VINES ROOMS",
    description:
      "Standard Double (₹1,750), Premium (₹2,250) & Executive Rooms (₹3,000) in Thiruvilwamala opposite Punarjani Gardens.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
};

export default function RoomsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
