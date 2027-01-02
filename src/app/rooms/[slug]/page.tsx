import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ROOMS, HOTEL_CONFIG } from "@/data/hotelData";
import RoomDetailClient from "./RoomDetailClient";

interface RoomPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return ROOMS.map((room) => ({
    slug: room.slug,
  }));
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const room = ROOMS.find((r) => r.slug === params.slug);
  if (!room) return {};

  const roomDescriptions: Record<string, string> = {
    "standard-double-room":
      "Standard Double Room in Thiruvilwamala at ₹1,750/night (2 guests, extra ₹350). AC, Wi-Fi, attached bath, opposite Punarjani Gardens.",
    "premium-room":
      "Premium Room with balcony in Thiruvilwamala at ₹2,250/night (2 guests, extra ₹350). AC, kettle, Wi-Fi, opposite Punarjani Gardens.",
    "executive-room":
      "Executive Room for up to 6 guests in Thiruvilwamala at ₹3,000/night (4 guests, extra ₹350). AC, Android TV, near Vilwadrinatha Temple.",
  };

  const title = `${room.name}, Thiruvilwamala`;
  const description = roomDescriptions[room.slug] || room.description.slice(0, 152);
  const url = `https://thevinesrooms.com/rooms/${room.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | THE VINES ROOMS`,
      description,
      url,
      images: [
        {
          url: room.coverImage,
          width: 1200,
          height: 800,
          alt: `${room.name} at THE VINES ROOMS, Thiruvilwamala`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | THE VINES ROOMS`,
      description,
      images: [room.coverImage],
    },
  };
}

export default function IndividualRoomPage({ params }: RoomPageProps) {
  const room = ROOMS.find((r) => r.slug === params.slug);

  if (!room) {
    notFound();
  }

  // Related rooms (excluding current)
  const relatedRooms = ROOMS.filter((r) => r.id !== room.id);

  const maxGuestsMatch = room.occupancy.match(/\d+/);
  const maxGuests = maxGuestsMatch ? Number(maxGuestsMatch[0]) : undefined;

  const roomSchema = {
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
          {
            "@type": "ListItem",
            position: 3,
            name: room.name,
            item: `https://thevinesrooms.com/rooms/${room.slug}`,
          },
        ],
      },
      {
        "@type": "HotelRoom",
        name: `${room.name} — ${HOTEL_CONFIG.name}, Thiruvilwamala`,
        description: room.description,
        url: `https://thevinesrooms.com/rooms/${room.slug}`,
        image: room.images.map((img) => `https://thevinesrooms.com${img.url}`),
        bed: {
          "@type": "BedDetails",
          typeOfBed: room.bedType,
        },
        occupancy: maxGuests
          ? {
              "@type": "QuantitativeValue",
              maxValue: maxGuests,
              unitText: "guests",
            }
          : undefined,
        amenityFeature: room.amenities.map((a) => ({
          "@type": "LocationFeatureSpecification",
          name: a.name,
          value: true,
        })),
        containedInPlace: {
          "@id": "https://thevinesrooms.com#hotel",
        },
        offers: room.price
          ? {
              "@type": "Offer",
              price: room.price,
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              url: `https://thevinesrooms.com/rooms/${room.slug}`,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: room.price,
                priceCurrency: "INR",
                unitText: "night",
              },
            }
          : undefined,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roomSchema) }}
      />
      <RoomDetailClient room={room} relatedRooms={relatedRooms} />
    </>
  );
}
