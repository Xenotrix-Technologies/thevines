"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  HOTEL_CONFIG,
  ROOMS,
  GALLERY_ITEMS,
  REVIEWS,
  NEARBY_ATTRACTIONS,
} from "@/data/hotelData";
import { useBooking } from "@/components/BookingContext";
import SectionHeading from "@/components/SectionHeading";
import RoomCard from "@/components/RoomCard";
import FaqSection from "@/components/home/FaqSection";
import NearestHospitalsSection from "@/components/NearestHospitalsSection";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import {
  Snowflake,
  Wifi,
  ShieldCheck,
  Zap,
  Sparkles,
  Car,
  UtensilsCrossed,
  Compass,
  Armchair,
  Briefcase,
  ArrowRight,
  MapPin,
  Star,
  Clock,
  Phone,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

// Highlights icon mapper
const getHighlightIcon = (iconName: string) => {
  switch (iconName) {
    case "Snowflake":
      return <Snowflake className="w-6 h-6" />;
    case "Wifi":
      return <Wifi className="w-6 h-6" />;
    case "ShieldCheck":
      return <ShieldCheck className="w-6 h-6" />;
    case "Zap":
      return <Zap className="w-6 h-6" />;
    case "Sparkles":
      return <Sparkles className="w-6 h-6" />;
    case "Car":
      return <Car className="w-6 h-6" />;
    case "UtensilsCrossed":
      return <UtensilsCrossed className="w-6 h-6" />;
    case "Compass":
      return <Compass className="w-6 h-6" />;
    case "Armchair":
      return <Armchair className="w-6 h-6" />;
    case "Briefcase":
      return <Briefcase className="w-6 h-6" />;
    default:
      return <Sparkles className="w-6 h-6" />;
  }
};

export default function HomePage() {
  const { openBooking } = useBooking();

  return (
    <div className="flex flex-col min-h-screen">
      {/* ============================================================ */}
      {/* 1. HERO SECTION                                              */}
      {/* ============================================================ */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center bg-[#424141] text-[#FFFFFF] overflow-hidden">
        {/* Immersive background photograph with parallax feel */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"
            alt="THE VINES ROOMS — AC rooms in Thiruvilwamala opposite Punarjani Gardens"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center scale-105 animate-pulse duration-[12000ms] opacity-60"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/70 to-[#000000]/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center flex flex-col items-center">
          {/* Overline branding */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#bebebe]/40 bg-[#FFFFFF]/5 backdrop-blur-sm mb-6 text-[#bebebe]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ebebeb]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] font-medium">
              Thiruvilwamala, Kerala · Opposite Punarjani Gardens
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#FFFFFF] max-w-4xl leading-[1.15]">
            Best Rooms in Thiruvilwamala
            <span className="block italic font-light text-[#bebebe] text-2xl sm:text-4xl md:text-5xl mt-2">
              A Calm Stay. A Better Experience.
            </span>
          </h1>

          {/* Property Intro */}
          <p className="mt-6 text-base sm:text-lg text-[#bebebe] max-w-2xl font-light leading-relaxed">
            Welcome to <strong>THE VINES ROOMS</strong> — peaceful, clean air-conditioned rooms in
            Thiruvilwamala, Kerala, just 3.2 km from Sree Vilwadrinatha Temple and right opposite Punarjani Gardens
            2nd Gate. Designed for families, couples, and pilgrims with direct year-round rates from ₹1,750/night.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="/rooms"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#424141] border border-[#bebebe]/60 text-[#FFFFFF] text-xs uppercase tracking-widest font-semibold hover:bg-[#2e2d2d] transition-all shadow-lg hover:shadow-xl"
            >
              <span>Explore Rooms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => openBooking()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#424141] border border-[#FFFFFF]/30 text-[#FFFFFF] text-xs uppercase tracking-widest font-medium hover:bg-[#000000] transition-colors backdrop-blur-xs group"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
              <span>Enquire on WhatsApp</span>
            </button>
          </div>

          {/* Quick Stats Bar in Hero */}
          <div className="mt-16 pt-8 border-t border-[#FFFFFF]/15 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 w-full max-w-3xl text-center">
            {HOTEL_CONFIG.stats.map((s, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-lg sm:text-2xl font-serif font-medium text-[#FFFFFF]">{s.value}</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#bebebe] mt-1">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center text-[#bebebe] text-[10px] uppercase tracking-widest gap-2">
          <span>Scroll to Discover</span>
          <div className="w-[1px] h-6 bg-[#ebebeb]/70 animate-pulse" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. ABOUT PREVIEW                                             */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-28 bg-[#ebebeb] border-b border-[#a6a6a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visuals Layout (6 cols) */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] w-full bg-[#ebebeb] overflow-hidden border border-[#a6a6a6] shadow-md">
                <Image
                  src="/images/rooms/the-vines-rooms-courtyard-entrance.jpeg"
                  alt="The Vines Rooms Courtyard and Garden Path"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Inset Secondary Image */}
              <div className="hidden sm:block absolute -bottom-8 -right-8 w-1/2 aspect-[4/3] bg-[#ebebeb] border-4 border-[#FFFFFF] shadow-xl overflow-hidden">
                <Image
                  src="/images/rooms/premium-room/premium-room-interior-view.jpeg"
                  alt="The Vines Rooms Architecture and Green Surroundings"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Narrative (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#424141] font-semibold block">
                Homely Comfort in Thiruvilwamala
              </span>

              <h2 className="text-3xl sm:text-4xl font-serif text-[#424141] tracking-tight leading-snug">
                Top-Rated Peaceful Stay Near Punarjani Gardens & Vilwadrinatha Temple
              </h2>

              <p className="text-sm sm:text-base text-[#424141] leading-relaxed">
                Set in the scenic temple town of Thiruvilwamala along the Pazhayannur Highway,{" "}
                <strong>THE VINES ROOMS</strong> offers a calm, spotless, and private stay directly opposite the
                2nd Gate of Punarjani Gardens and just 7 minutes (3.2 km) from the revered{" "}
                <strong>Sree Vilwadrinatha Temple</strong>.
              </p>

              <p className="text-sm sm:text-base text-[#424141] leading-relaxed">
                Whether you are visiting for spiritual darshan at Sree Vilwadrinatha Temple or Pambady Ivormadom
                Krishna Temple (4.9 km), enjoying the calm waters of Cheerakuzhy Dam (2.3 km), exploring Kuthampully
                Handloom Village (5.9 km), or attending a family function, our AC rooms include high-speed Wi-Fi,
                free on-site parking, 24-hour security, power backup, and attentive care.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row gap-4 sm:items-center">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#424141] border-b-2 border-[#bebebe] pb-1 hover:text-[#000000] transition-colors"
                >
                  <span>Learn More About The Vines</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="text-xs text-[#424141] flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#424141]" />
                  <span>Opp: 2nd Gate, Punarjani Gardens</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. HOTEL HIGHLIGHTS / FACILITIES                             */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-28 bg-[#ebebeb] border-b border-[#a6a6a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Hospitality Amenities"
            title="Designed for Your Comfort and Peace"
            subtitle="Carefully considered facilities ensure every guest enjoys seamless relaxation, security, and attentive care."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOTEL_CONFIG.highlights.map((item, idx) => {
              const isPairedLastRow =
                HOTEL_CONFIG.highlights.length % 4 === 2 &&
                idx >= HOTEL_CONFIG.highlights.length - 2;
              return (
                <div
                  key={idx}
                  className={`group relative min-h-[270px] bg-[#424141] p-7 border border-[#a6a6a6] rounded-[19px] overflow-hidden shadow-md hover:shadow-xl hover-lift transition-all duration-300 flex flex-col justify-between ${isPairedLastRow ? "lg:col-span-2" : ""
                    }`}
                >
                  {/* Background Image */}
                  <Image
                    src={item.image}
                    alt={`${item.title} at THE VINES ROOMS, Thiruvilwamala`}
                    fill
                    sizes={
                      isPairedLastRow
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    }
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Light Gradient Overlay for Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-black/15 group-hover:via-black/25 transition-colors duration-300" />

                  <div className="relative z-10">
                    <div className="w-12 h-12 flex items-center justify-center bg-black/25 backdrop-blur-md text-white mb-5 border border-white/30 rounded-[12px]">
                      {getHighlightIcon(item.icon)}
                    </div>
                    <h3 className="text-base font-serif font-medium text-white tracking-wide drop-shadow-sm">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-white/90 leading-relaxed drop-shadow-sm">
                      {item.description}
                    </p>
                  </div>
                  <div className="relative z-10 mt-6 pt-4 border-t border-white/20 flex items-center gap-1.5 text-[11px] text-white/80 font-mono drop-shadow-sm">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span className="w-4 h-[1px] bg-white/30" />
                    <span className="uppercase text-[9px]">Verified</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. FEATURED ROOMS                                            */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-28 bg-[#ebebeb] border-b border-[#a6a6a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#424141] font-semibold block mb-2">
                Accommodations
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#424141] tracking-tight">
                Featured Room Categories
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#424141] max-w-xl">
                Choose between our well-appointed room categories, tailored for couples, solo travelers, and larger
                families.
              </p>
            </div>

            <Link
              href="/rooms"
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#424141] hover:text-[#000000] transition-colors"
            >
              <span>View All 3 Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOMS.map((room) => (
              <RoomCard key={room.id} room={room} layout="grid" />
            ))}
          </div>

          {/* Policy notes banner */}
          <div className="mt-12 p-6 bg-[#FFFFFF] border border-[#a6a6a6] rounded-[19px] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#424141]">
            <div className="flex items-center gap-4">
              <Clock className="w-5 h-5 text-[#424141] flex-shrink-0" />
              <span>
                Standard Check-in: <strong>12:00 PM</strong> · Standard Check-out: <strong>11:00 AM</strong>.
                Early check-in subject to room availability upon WhatsApp enquiry.
              </span>
            </div>
            <button
              onClick={() => openBooking()}
              className="text-[#424141] font-semibold underline underline-offset-4 whitespace-nowrap hover:text-[#000000]"
            >
              Check Availability →
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4B. WHY BOOK DIRECT WITH THE VINES?                          */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-28 bg-[#ebebeb] border-b border-[#a6a6a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFFFFF] border border-[#a6a6a6] rounded-[19px] p-8 sm:p-12 md:p-16 shadow-xs">
            <div className="max-w-3xl mx-auto text-center">
              <SectionHeading
                badge="Direct Booking Advantage"
                title="Why Book Direct with The Vines?"
                align="center"
                className="mb-8 sm:mb-10"
              />

              <div className="space-y-5 text-sm sm:text-base text-[#424141] leading-relaxed">
                <p>
                  At The Vines, we believe a great stay should come with a great price. That&apos;s why we welcome
                  guests through our direct booking channel rather than listing our property on third-party booking
                  platforms. By eliminating third-party booking commissions, we can offer better value without
                  compromising on comfort or quality.
                </p>
                <p>
                  We also believe in transparent pricing. No peak-season surcharges, no off-season price changes,
                  and no hidden seasonal rates. Our prices remain consistent throughout the year, 24 hours a day,
                  365 days a year.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#a6a6a6]">
                <p className="font-serif text-lg sm:text-xl md:text-2xl text-[#424141] font-medium tracking-tight">
                  Best Stay. Better Price. Starting at ₹1,750/night — No Seasonal Changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. GALLERY PREVIEW                                           */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-28 bg-[#424141] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Visual Gallery"
            title="A Curated Look at Spaces & Atmosphere"
            subtitle="Authentic photographs of The Vines Rooms, peaceful courtyards, guest accommodations, and local landscapes."
            light
          />

          {/* Grid of original photos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {GALLERY_ITEMS.slice(0, 8).map((item) => (
              <Link
                key={item.id}
                href="/gallery"
                className="group relative overflow-hidden bg-[#424141]/40 border border-[#424141] rounded-[19px] aspect-[4/3] shadow-md hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1.5 transition-all duration-300"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#424141]/65 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                  <span className="text-[10px] uppercase tracking-widest text-[#bebebe]">
                    {item.category}
                  </span>
                  <p className="text-xs font-serif text-[#FFFFFF] font-medium truncate mt-0.5">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#FFFFFF] text-[#424141] text-xs uppercase tracking-widest font-semibold hover:bg-[#ebebeb] transition-colors"
            >
              <span>Explore Full Gallery (24+ Photos)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. LOCATION & NEARBY ATTRACTIONS                             */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-28 bg-[#ebebeb] border-b border-[#a6a6a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Strategic Location"
            title="Explore Thiruvilwamala & Surroundings"
            subtitle="Conveniently situated along the Pazhayannur Highway right opposite Punarjani Gardens 2nd Gate, close to renowned temples, heritage sites, and riverbanks."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Attractions List (7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {NEARBY_ATTRACTIONS.map((att, index) => {
                const isFeatured = index === 0 && NEARBY_ATTRACTIONS.length % 2 !== 0;
                return (
                  <a
                    key={att.id}
                    href={att.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get Google Maps directions to ${att.name}`}
                    className={`group p-5 bg-[#FFFFFF] border border-[#a6a6a6] rounded-[19px] overflow-hidden hover:border-[#424141] hover:shadow-md transition-all flex flex-col justify-between cursor-pointer ${isFeatured ? "sm:col-span-2" : ""
                      }`}
                  >
                    <div className={isFeatured ? "sm:flex sm:gap-5 sm:items-center" : ""}>
                      <div
                        className={`relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#ebebeb] ${isFeatured ? "sm:w-1/2 sm:shrink-0 sm:mb-0 mb-3.5" : "mb-3.5"
                          }`}
                      >
                        <Image
                          src={att.image}
                          alt={att.name}
                          fill
                          sizes={isFeatured ? "(max-width: 768px) 100vw, 40vw" : "(max-width: 768px) 100vw, 30vw"}
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className={isFeatured ? "sm:flex-1" : ""}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] uppercase tracking-wider text-[#424141] font-semibold block">
                            {att.distanceOrType}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#424141] group-hover:text-[#424141] font-medium transition-colors">
                            <span>Directions</span>
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>
                        <h3 className="text-base sm:text-sm font-serif font-medium text-[#424141] mt-1 group-hover:underline underline-offset-4">
                          {att.name}
                        </h3>
                        <p className="text-sm text-[#424141] mt-1.5 leading-relaxed">
                          {att.description}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Location & Map Card (5 cols) */}
            <div className="lg:col-span-5 bg-[#424141] text-[#FFFFFF] p-6 sm:p-8 border border-[#424141] rounded-[19px] overflow-hidden shadow-md space-y-6 lg:sticky lg:top-28">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#bebebe] block font-medium">
                  Property Address
                </span>
                <h3 className="text-xl font-serif text-[#FFFFFF] mt-1">THE VINES ROOMS</h3>
                <p className="text-sm text-[#bebebe] mt-2 leading-relaxed">
                  {HOTEL_CONFIG.contact.address}
                </p>
              </div>

              {/* Embedded Interactive Map */}
              <div className="relative w-full aspect-[4/3] bg-[#424141] overflow-hidden rounded-[14px] border border-[#424141]">
                <iframe
                  title="The Vines Rooms Location Map"
                  src={HOTEL_CONFIG.contact.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale contrast-125"
                />
              </div>

              <div className="space-y-3 pt-2 text-xs text-[#bebebe]">
                <div className="flex items-center justify-between pb-2 border-b border-[#424141]">
                  <span className="text-[#bebebe]">Primary Contact:</span>
                  <a href={`tel:${HOTEL_CONFIG.contact.primaryPhoneRaw}`} className="text-[#FFFFFF] hover:underline">
                    {HOTEL_CONFIG.contact.primaryPhone}
                  </a>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#424141]">
                  <span className="text-[#bebebe]">Email:</span>
                  <a href={`mailto:${HOTEL_CONFIG.contact.email}`} className="text-[#FFFFFF] hover:underline">
                    {HOTEL_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <a
                  href={HOTEL_CONFIG.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#FFFFFF] text-[#424141] text-xs uppercase tracking-widest font-semibold hover:bg-[#ebebeb] transition-colors rounded-lg"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6B. NEAREST HOSPITALS & CLINICS                              */}
      {/* ============================================================ */}
      <NearestHospitalsSection />

      {/* ============================================================ */}
      {/* 7. GUEST EXPERIENCE / TESTIMONIALS                           */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-28 bg-[#ebebeb] border-b border-[#a6a6a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Verified Guest Feedback"
            title="Real Experiences from Visitors"
            subtitle="Authentic reviews submitted by travelers and families who experienced our hospitality in Thiruvilwamala."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-[#FFFFFF] p-6 sm:p-8 border border-[#a6a6a6] rounded-[19px] overflow-hidden shadow-xs hover:shadow-md flex flex-col justify-between hover-lift transition-all duration-300"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-[#424141] mb-4" aria-label="5 out of 5 stars">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#424141] text-[#424141]" />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-[#424141] italic leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#a6a6a6] flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-[#424141] font-serif">
                      {review.name}
                    </h3>
                    <span className="text-[10px] text-[#424141] block">{review.date}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-[#424141] font-medium">
                    Google Review
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. FREQUENTLY ASKED QUESTIONS (FAQS)                         */}
      {/* ============================================================ */}
      <FaqSection />

      {/* ============================================================ */}
      {/* 9. FINAL CALL TO ACTION                                      */}
      {/* ============================================================ */}
      <section className="py-20 sm:py-24 bg-[#424141] text-[#FFFFFF] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#bebebe] font-medium block mb-3">
            Reserve Your Visit
          </span>

          <h2 className="text-3xl sm:text-5xl font-serif text-[#FFFFFF] tracking-tight">
            Your Comfortable Stay Starts Here.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#bebebe] max-w-xl mx-auto font-light leading-relaxed">
            Reach out through WhatsApp to check instant room availability, discuss custom check-in requirements, or
            secure your dates at The Vines Rooms.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => openBooking()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#FFFFFF] text-[#424141] text-xs uppercase tracking-widest font-semibold hover:bg-[#ebebeb] transition-all shadow-md group"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
              <span>Enquire on WhatsApp</span>
            </button>

            <a
              href={`tel:${HOTEL_CONFIG.contact.primaryPhoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#424141] border border-[#424141] text-[#FFFFFF] text-xs uppercase tracking-widest font-medium hover:bg-[#000000] hover:border-[#bebebe] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#bebebe]" />
              <span>Call +91 79944 31227</span>
            </a>
          </div>

          <div className="mt-8 text-[11px] text-[#bebebe]">
            Opp: 2nd Gate, Punarjani Gardens, Highway, Pazhayannur, Thiruvilwamala, Kerala 680588
          </div>
        </div>
      </section>
    </div>
  );
}

