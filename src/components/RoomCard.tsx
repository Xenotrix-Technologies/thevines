"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RoomType } from "@/data/hotelData";
import { useBooking } from "./BookingContext";
import {
  Users,
  Bed,
  Wifi,
  Snowflake,
  Tv,
  Coffee,
  Maximize,
  ShowerHead,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

interface RoomCardProps {
  room: RoomType;
  layout?: "grid" | "detailed";
}

// Icon helper
const renderAmenityIcon = (iconName: string) => {
  switch (iconName) {
    case "Snowflake":
      return <Snowflake className="w-3.5 h-3.5" />;
    case "Wifi":
      return <Wifi className="w-3.5 h-3.5" />;
    case "Tv":
      return <Tv className="w-3.5 h-3.5" />;
    case "Coffee":
      return <Coffee className="w-3.5 h-3.5" />;
    case "Maximize":
      return <Maximize className="w-3.5 h-3.5" />;
    case "ShowerHead":
      return <ShowerHead className="w-3.5 h-3.5" />;
    case "Sparkles":
      return <Sparkles className="w-3.5 h-3.5" />;
    default:
      return <Check className="w-3.5 h-3.5" />;
  }
};

export default function RoomCard({ room, layout = "grid" }: RoomCardProps) {
  const { openBooking } = useBooking();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [preloadSlides, setPreloadSlides] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPreloadSlides(true);
    setActiveImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPreloadSlides(true);
    setActiveImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  if (layout === "detailed") {
    return (
      <div
        id={room.id}
        className="scroll-mt-24 bg-[#FFFFFF] border border-[#a6a6a6] rounded-[19px] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Main Room Photos Slider (7 cols) */}
          <div
            onMouseEnter={() => setPreloadSlides(true)}
            onTouchStart={() => setPreloadSlides(true)}
            className="lg:col-span-7 relative bg-[#424141] group min-h-[360px] sm:min-h-[460px] overflow-hidden select-none"
          >
            {room.images.length > 0 ? (
              room.images.map((img, idx) => {
                const isAdjacent =
                  idx === (activeImageIndex + 1) % room.images.length ||
                  idx === (activeImageIndex - 1 + room.images.length) % room.images.length;
                const shouldLoadEager = idx === 0 || (preloadSlides && (idx === activeImageIndex || isAdjacent));
                return (
                  <Image
                    key={img.url + idx}
                    src={img.url}
                    alt={img.alt || room.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    priority={idx === 0}
                    loading={idx === 0 ? undefined : shouldLoadEager ? "eager" : "lazy"}
                    className={`object-cover object-center transition-opacity duration-200 ${
                      activeImageIndex === idx
                        ? "opacity-100 z-[1]"
                        : "opacity-0 z-0 pointer-events-none"
                    }`}
                  />
                );
              })
            ) : (
              <Image
                src={room.coverImage}
                alt={`${room.name} - AC room at THE VINES ROOMS, Thiruvilwamala`}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
                className="object-cover object-center"
              />
            )}

            {/* Slider arrows */}
            {room.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/65 hover:bg-black active:scale-90 text-white rounded-full opacity-90 group-hover:opacity-100 transition-all duration-150 cursor-pointer shadow-md"
                  aria-label="Previous room photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/65 hover:bg-black active:scale-90 text-white rounded-full opacity-90 group-hover:opacity-100 transition-all duration-150 cursor-pointer shadow-md"
                  aria-label="Next room photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Thumb dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1.5 bg-black/55 backdrop-blur-sm rounded-full">
                  {room.images.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setActiveImageIndex(idx);
                      }}
                      className={`h-2 rounded-full transition-all duration-150 cursor-pointer ${
                        activeImageIndex === idx ? "w-5 bg-[#ebebeb]" : "w-2 bg-[#FFFFFF]/60 hover:bg-[#FFFFFF]"
                      }`}
                      aria-label={`Jump to image ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Image caption */}
            {room.images[activeImageIndex]?.caption && (
              <div className="absolute top-4 left-4 right-4 z-10 pointer-events-none text-xs text-white bg-black/60 backdrop-blur-sm px-3 py-1.5 inline-block max-w-max">
                {room.images[activeImageIndex].caption}
              </div>
            )}
          </div>

          {/* Room Details Column (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#a6a6a6]">
            <div>
              <div className="flex items-center justify-between text-xs text-[#424141] uppercase tracking-widest pb-2 border-b border-[#a6a6a6]">
                <span>{room.bedType}</span>
                <span className="font-semibold text-[#424141]">{room.occupancy}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif text-[#424141] mt-4">
                <Link
                  href={`/rooms/${room.slug}`}
                  className="hover:underline underline-offset-4 transition-colors"
                >
                  {room.name}
                </Link>
              </h3>
              <p className="text-base text-[#424141] font-medium tracking-wide mt-1">
                {room.tagline}
              </p>

              <p className="text-base sm:text-[17px] text-[#424141] leading-relaxed mt-4 font-normal">
                {room.description}
              </p>

              {/* Room highlights */}
              <div className="mt-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#424141] block mb-2.5">
                  Key Inclusions
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[15px] sm:text-sm text-[#424141]">
                  {room.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#424141] flex-shrink-0 mt-2" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Amenities Grid */}
              <div className="mt-6 pt-5 border-t border-[#a6a6a6]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#424141] block mb-3">
                  In-Room Amenities
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {room.amenities.map((a, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-2.5 bg-[#ebebeb] border border-[#a6a6a6] text-xs sm:text-[13px] leading-snug text-[#424141]"
                    >
                      <span className="text-[#424141] flex-shrink-0">{renderAmenityIcon(a.icon)}</span>
                      <span>{a.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Note & Actions */}
            <div className="mt-8 pt-6 border-t border-[#a6a6a6]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#424141] block">
                    Direct Tariff
                  </span>
                  {room.price ? (
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-serif font-semibold text-[#424141]">
                          ₹{room.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-xs text-[#424141]">
                          / night {room.baseGuests ? `(${room.baseGuests} guests)` : ""}
                        </span>
                      </div>
                      {room.extraPersonPrice && (
                        <span className="text-xs text-[#424141]/90 block mt-0.5">
                          Extra person: ₹{room.extraPersonPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="text-sm font-medium text-[#424141]">
                      {room.pricePlaceholder || "Available on enquiry"}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => openBooking(room.name)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#424141] text-[#FFFFFF] text-xs uppercase tracking-widest font-medium hover:bg-[#2e2d2d] transition-colors shadow-sm group"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid layout (for Homepage Featured Rooms)
  return (
    <article className="group bg-[#FFFFFF] border border-[#a6a6a6] rounded-[19px] overflow-hidden flex flex-col justify-between hover-lift">
      {/* Room Image */}
      <Link
        href={`/rooms/${room.slug}`}
        className="relative aspect-[16/10] overflow-hidden bg-[#424141] block"
        aria-label={`View ${room.name} details`}
      >
        <Image
          src={room.coverImage}
          alt={`${room.name} - AC room at THE VINES ROOMS, Thiruvilwamala`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Occupancy pill */}
        <div className="absolute top-3 left-3 bg-[#FFFFFF]/95 backdrop-blur-xs px-2.5 py-1 text-[10px] uppercase tracking-widest font-medium text-[#424141] border border-[#a6a6a6]">
          {room.occupancy}
        </div>

        {/* Room name on image */}
        <div className="absolute bottom-3 left-4 right-4">
          <span className="text-[10px] uppercase tracking-widest text-[#bebebe] block">
            {room.bedType}
          </span>
          <h3 className="text-xl font-serif text-[#FFFFFF] tracking-wide">{room.name}</h3>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[15px] sm:text-sm text-[#424141] line-clamp-3 leading-relaxed mb-4">
            {room.description}
          </p>

          {/* Key Facilities icons */}
          <div className="space-y-1.5 py-3 border-y border-[#a6a6a6]">
            <span className="text-xs uppercase tracking-wider text-[#424141] block mb-1">
              Key Facilities
            </span>
            <div className="flex flex-wrap gap-2">
              {room.highlights.slice(0, 3).map((h, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 text-xs text-[#424141] bg-[#ebebeb] px-2.5 py-1 border border-[#a6a6a6]"
                >
                  <Check className="w-3 h-3 text-[#424141]" />
                  <span>{h}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Price Summary */}
        {room.price && (
          <div className="mt-4 pt-3 border-t border-[#a6a6a6] flex items-baseline justify-between gap-2">
            <div>
              <span className="text-lg font-serif font-semibold text-[#424141]">
                ₹{room.price.toLocaleString("en-IN")}
              </span>
              <span className="text-[11px] text-[#424141] ml-1">
                / night {room.baseGuests ? `(${room.baseGuests} guests)` : ""}
              </span>
            </div>
            {room.extraPersonPrice && (
              <span className="text-[10px] text-[#424141] whitespace-nowrap">
                Extra: ₹{room.extraPersonPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        )}

        {/* Card CTA Buttons */}
        <div className={`${room.price ? "mt-3" : "mt-6 pt-2"} grid grid-cols-2 gap-2`}>
          <Link
            href={`/rooms/${room.slug}`}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs uppercase tracking-wider bg-[#424141] text-[#FFFFFF] border border-[#424141] hover:bg-[#000000] transition-colors text-center font-medium"
          >
            <span>View Details</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
          <button
            onClick={() => openBooking(room.name)}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs uppercase tracking-wider bg-[#424141] text-[#FFFFFF] hover:bg-[#2e2d2d] transition-colors text-center font-medium shadow-xs group"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] group-hover:scale-110 transition-transform" />
            <span>Book Room</span>
          </button>
        </div>
      </div>
    </article>
  );
}

