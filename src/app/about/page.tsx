"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { HOTEL_CONFIG, NEARBY_ATTRACTIONS } from "@/data/hotelData";
import { useBooking } from "@/components/BookingContext";
import {
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  MapPin,
  UtensilsCrossed,
  Clock,
  ArrowRight,
} from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function AboutPage() {
  const { openBooking } = useBooking();

  return (
    <div className="pt-24 pb-20 bg-[#ebebeb] min-h-screen">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 border-b border-[#a6a6a6]">
        <SectionHeading
          as="h1"
          badge="Our Story & Philosophy"
          title="Hospitality Rooted in Calm & Privacy"
          subtitle="Discover THE VINES ROOMS — a comfortable, homely accommodation located in Thiruvilwamala, Kerala, offering a relaxed environment for mindful travelers."
        />
      </div>

      {/* Main Editorial Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Main Photo Showcase (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#424141] border border-[#a6a6a6] shadow-sm">
              <Image
                src="/images/rooms/the-vines-rooms-thiruvilwamala-exterior.jpg"
                alt="THE VINES ROOMS exterior along Pazhayannur Highway, Thiruvilwamala"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ebebeb] border border-[#a6a6a6]">
                <Image
                  src="/images/rooms/the-vines-rooms-courtyard-entrance.jpeg"
                  alt="Courtyard and entrance walkway at THE VINES ROOMS, Thiruvilwamala"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ebebeb] border border-[#a6a6a6]">
                <Image
                  src="/images/rooms/premium-room/premium-room-amenity-view.jpg"
                  alt="In-house dine-in area at THE VINES ROOMS, Thiruvilwamala"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Narrative Story (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#424141] font-semibold block mb-2">
                About The Property
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#424141] tracking-tight leading-snug">
                Comfort and Quiet in the Heart of Thiruvilwamala
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#424141] leading-relaxed">
              <strong>THE VINES ROOMS</strong> was established with a singular objective: to provide visitors to
              Thiruvilwamala with a dependable, spotless, and peaceful lodging option where privacy and comfort are
              uncompromised.
            </p>

            <p className="text-sm sm:text-base text-[#424141] leading-relaxed">
              Positioned conveniently opposite the second gate of Punarjani Gardens along the Pazhayannur Highway,
              our boutique property hosts 7 thoughtfully appointed guest rooms. From spacious family suites to
              breezy balcony rooms and standard double options, each space is maintained with rigorous cleanliness
              standards.
            </p>

            <p className="text-sm sm:text-base text-[#424141] leading-relaxed">
              We cater to pilgrims seeking early morning darshan at historic temples, travelers discovering the
              artisan heritage of Kuthampully handloom weavers, and guests celebrating family milestones in the
              Thiruvilwamala and Pazhayannur region.
            </p>

            <div className="pt-4 border-t border-[#a6a6a6] grid grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-[#FFFFFF] border border-[#a6a6a6]">
                <span className="font-serif text-lg font-medium text-[#424141] block">7 Rooms</span>
                <span className="text-[11px] text-[#424141]">Intimate & manageable scale</span>
              </div>
              <div className="p-3.5 bg-[#FFFFFF] border border-[#a6a6a6]">
                <span className="font-serif text-lg font-medium text-[#424141] block">24/7 Security</span>
                <span className="text-[11px] text-[#424141]">Monitored peaceful premises</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* PHILOSOPHY & VALUES                                          */}
      {/* ============================================================ */}
      <div className="py-20 bg-[#ebebeb] border-y border-[#a6a6a6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Hospitality Philosophy"
            title="The Principles That Guide Our Service"
            subtitle="We believe memorable hospitality is built on simple, honest fundamentals: cleanliness, genuine care, and dependable facilities."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FFFFFF] p-8 border border-[#a6a6a6] shadow-xs space-y-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#ebebeb] border border-[#a6a6a6] text-[#424141]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif text-[#424141]">Uncompromised Privacy & Safety</h3>
              <p className="text-sm text-[#424141] leading-relaxed">
                We respect our guests&apos; personal space. With 24-hour premises security, private attached bathrooms,
                and a calm courtyard, you can rest with total peace of mind.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-8 border border-[#a6a6a6] shadow-xs space-y-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#ebebeb] border border-[#a6a6a6] text-[#424141]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif text-[#424141]">Spotless Hygiene & Linens</h3>
              <p className="text-sm text-[#424141] leading-relaxed">
                Every room undergoes diligent daily housekeeping. From sanitized bedding to sparkling fixtures and
                complimentary toiletries, cleanliness is our highest priority.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-8 border border-[#a6a6a6] shadow-xs space-y-4">
              <div className="w-12 h-12 flex items-center justify-center bg-[#ebebeb] border border-[#a6a6a6] text-[#424141]">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif text-[#424141]">Attentive, Homely Care</h3>
              <p className="text-sm text-[#424141] leading-relaxed">
                As highlighted by our verified guest reviews, our staff treats every visitor with genuine Kerala
                warmth, assisting with local guidance, meal arrangements, and travel needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* FACILITIES OVERVIEW                                          */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#424141] font-semibold block">
              Guest Amenities
            </span>
            <h2 className="text-3xl font-serif text-[#424141]">
              Modern Amenities in a Peaceful Setting
            </h2>
            <p className="text-sm sm:text-base text-[#424141] leading-relaxed">
              We ensure our guests stay refreshed and connected without friction. All rooms are equipped with
              individual split air conditioners, high-speed Wi-Fi, LED TVs, and dependable power backup.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-sm text-[#424141]">
                <div className="w-6 h-6 flex items-center justify-center bg-[#ebebeb] rounded-full flex-shrink-0 mt-0.5">
                  <UtensilsCrossed className="w-3.5 h-3.5 text-[#424141]" />
                </div>
                <div>
                  <strong className="text-[#424141]">Dine-in Facility:</strong> An inviting dining area serving
                  homestyle meals for breakfast, lunch, and dinner upon guest request.
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#424141]">
                <div className="w-6 h-6 flex items-center justify-center bg-[#ebebeb] rounded-full flex-shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-[#424141]" />
                </div>
                <div>
                  <strong className="text-[#424141]">Round-the-Clock Support:</strong> Front desk assistance ready
                  to help with early departures, temple schedules, or local taxi coordination.
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#424141]">
                <div className="w-6 h-6 flex items-center justify-center bg-[#ebebeb] rounded-full flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#424141]" />
                </div>
                <div>
                  <strong className="text-[#424141]">Ample On-Site Parking:</strong> Secure vehicle space for family
                  cars, tour travelers, and two-wheelers.
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#424141] text-[#FFFFFF] text-xs uppercase tracking-widest font-semibold hover:bg-[#2e2d2d] transition-colors group"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>Enquire About Your Stay</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] bg-[#424141] border border-[#a6a6a6] overflow-hidden shadow-sm">
            <Image
              src="/images/rooms/the-vines-rooms-dining-setup.jpg"
              alt="Dining hall and common lounge at THE VINES ROOMS, Thiruvilwamala"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

