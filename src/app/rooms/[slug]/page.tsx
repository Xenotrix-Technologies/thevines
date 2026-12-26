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

  return <RoomDetailClient room={room} relatedRooms={relatedRooms} />;
}
