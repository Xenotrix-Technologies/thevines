import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import WhatsAppBookingModal from "@/components/WhatsAppBookingModal";
import { BookingProvider } from "@/components/BookingContext";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { HOTEL_CONFIG, ROOMS } from "@/data/hotelData";

export const metadata: Metadata = {
  metadataBase: new URL("https://thevinesrooms.com"),
  title: {
    default: "Rooms in Thiruvilwamala & Pazhayannur | THE VINES ROOMS",
    template: "%s | THE VINES ROOMS",
  },
  description:
    "AC rooms in Thiruvilwamala opposite Punarjani Gardens 2nd Gate on Pazhayannur Highway. Stay near Vilwadrinatha Temple. Wi-Fi, parking & WhatsApp booking.",
  alternates: {
    canonical: "https://thevinesrooms.com/",
  },
  keywords: [
    "The Vines Rooms",
    "rooms in Thiruvilwamala",
    "lodge in Thiruvilwamala",
    "hotel in Pazhayannur",
    "rooms near Punarjani Gardens",
    "stay near Vilwadrinatha Temple",
    "Pambady Ivormadom Temple accommodation",
    "Kuthampully Handloom stay",
    "WhatsApp Hotel Booking Kerala",
  ],
  authors: [{ name: "THE VINES ROOMS" }],
  creator: "THE VINES ROOMS",
  publisher: "THE VINES ROOMS",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Rooms in Thiruvilwamala & Pazhayannur | THE VINES ROOMS",
    description:
      "AC rooms in Thiruvilwamala opposite Punarjani Gardens 2nd Gate on Pazhayannur Highway. Stay near Vilwadrinatha Temple. Wi-Fi, parking & WhatsApp booking.",
    url: "https://thevinesrooms.com/",
    siteName: "THE VINES ROOMS",
    images: [
      {
        url: "/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg",
        width: 1200,
        height: 800,
        alt: "THE VINES ROOMS exterior facade opposite Punarjani Gardens, Thiruvilwamala",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rooms in Thiruvilwamala & Pazhayannur | THE VINES ROOMS",
    description:
      "AC rooms in Thiruvilwamala opposite Punarjani Gardens 2nd Gate. Stay near Vilwadrinatha Temple. Wi-Fi, parking & WhatsApp booking.",
    images: ["/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // LocalBusiness & Hotel Schema JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://thevinesrooms.com#website",
        "url": "https://thevinesrooms.com/",
        "name": HOTEL_CONFIG.name,
      },
      {
        "@type": "Hotel",
        "@id": "https://thevinesrooms.com#hotel",
        "name": HOTEL_CONFIG.name,
        "url": "https://thevinesrooms.com/",
        "description":
          "The Vines Rooms offers a peaceful and comfortable retreat in the heart of Kerala, located at Thiruvilwamala, near Punarjani Gardens. Featuring Standard Double, Premium, and Executive Rooms with modern amenities.",
        "image": [
          "https://thevinesrooms.com/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg",
          "https://thevinesrooms.com/images/rooms/standard-double-room/standard-double-room-bedroom.jpg",
          "https://thevinesrooms.com/images/rooms/premium-room/premium-room-balcony-bedroom.jpg",
          "https://thevinesrooms.com/images/rooms/executive-room/executive-room-family-suite.jpg",
        ],
        "telephone": HOTEL_CONFIG.contact.primaryPhone,
        "email": HOTEL_CONFIG.contact.email,
        "hasMap": HOTEL_CONFIG.contact.googleMapsUrl,
        "sameAs": [HOTEL_CONFIG.contact.googleMapsUrl],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": HOTEL_CONFIG.contact.primaryPhone,
            "contactType": "reservations",
            "areaServed": "IN",
          },
          {
            "@type": "ContactPoint",
            "telephone": HOTEL_CONFIG.contact.secondaryPhone,
            "contactType": "customer service",
            "areaServed": "IN",
          },
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": HOTEL_CONFIG.contact.address,
          "addressLocality": HOTEL_CONFIG.contact.locality,
          "addressRegion": HOTEL_CONFIG.contact.state,
          "postalCode": HOTEL_CONFIG.contact.pincode,
          "addressCountry": "IN",
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": HOTEL_CONFIG.contact.geo.lat,
          "longitude": HOTEL_CONFIG.contact.geo.lng,
        },
        "areaServed": ["Thiruvilwamala", "Pazhayannur", "Thrissur"],
        "checkinTime": HOTEL_CONFIG.policies.checkIn,
        "checkoutTime": HOTEL_CONFIG.policies.checkOut,
        "numberOfRooms": 7,
        "currenciesAccepted": "INR",
        "priceRange": "₹1,750 - ₹3,000",
        "containsPlace": ROOMS.map((room) => ({
          "@type": "HotelRoom",
          "name": room.name,
          "description": room.description,
          "url": `https://thevinesrooms.com/rooms/${room.slug}`,
          "image": `https://thevinesrooms.com${room.coverImage}`,
          "offers": room.price
            ? {
                "@type": "Offer",
                "price": room.price,
                "priceCurrency": "INR",
                "availability": "https://schema.org/InStock",
                "url": `https://thevinesrooms.com/rooms/${room.slug}`,
              }
            : undefined,
        })),
        "amenityFeature": HOTEL_CONFIG.highlights.map((h) => ({
          "@type": "LocationFeatureSpecification",
          "name": h.title,
          "value": true,
        })),
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-[#ebebeb] text-[#424141] min-h-screen flex flex-col antialiased">
        <BookingProvider>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <WhatsAppBookingModal />
          <AnalyticsTracker />
        </BookingProvider>
      </body>
    </html>
  );
}
