"use client";

import React from "react";
import { ROOMS, HOTEL_CONFIG } from "@/data/hotelData";
import SectionHeading from "@/components/SectionHeading";
import RoomCard from "@/components/RoomCard";
import { useBooking } from "@/components/BookingContext";
import {
  Clock,
  ShieldCheck,
  Zap,
  Check,
  Minus,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

export default function RoomsPage() {
  const { openBooking } = useBooking();

  return (
    <div className="pt-24 pb-20 bg-[#ebebeb] min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 border-b border-[#a6a6a6]">
        <SectionHeading
          as="h1"
          badge="Accommodations"
          title="AC Rooms & Tariff in Thiruvilwamala"
          subtitle="Explore our thoughtfully designed room categories opposite Punarjani Gardens, 3.2 km from Sree Vilwadrinatha Temple. Transparent year-round rates starting at ₹1,750/night."
        />

        {/* Quick Room Jump Nav */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {ROOMS.map((r) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              className="px-4 py-2 text-xs uppercase tracking-wider bg-[#FFFFFF] text-[#424141] border border-[#a6a6a6] hover:border-[#424141] hover:bg-[#ebebeb]/40 transition-colors font-medium"
            >
              {r.name}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Room Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {ROOMS.map((room) => (
          <RoomCard key={room.id} room={room} layout="detailed" />
        ))}

        {/* ============================================================ */}
        {/* ROOM COMPARISON TABLE                                        */}
        {/* ============================================================ */}
        <div className="pt-12 border-t border-[#a6a6a6]">
          <SectionHeading
            badge="Overview"
            title="Room Features & Inclusions Comparison"
            subtitle="Side-by-side comparison of amenities and capacity across our 3 room categories."
          />

          <div className="overflow-x-auto border border-[#a6a6a6] bg-[#FFFFFF] shadow-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#424141] text-[#FFFFFF]">
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#424141] w-1/4">
                    Feature / Facility
                  </th>
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#424141] text-center w-1/4">
                    Standard Double Room
                  </th>
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#424141] text-center w-1/4 bg-[#424141]">
                    Premium Room
                  </th>
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#424141] text-center w-1/4">
                    Executive Room
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#a6a6a6] text-[#424141]">
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Tariff / Night</td>
                  <td className="p-4 text-center font-semibold text-[#424141]">
                    ₹1,750 <span className="font-normal text-[#424141]/80">(2 guests)</span>
                  </td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 font-semibold text-[#424141]">
                    ₹2,250 <span className="font-normal text-[#424141]/80">(2 guests)</span>
                  </td>
                  <td className="p-4 text-center font-semibold text-[#424141]">
                    ₹3,000 <span className="font-normal text-[#424141]/80">(4 guests)</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Extra Person</td>
                  <td className="p-4 text-center">₹350</td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 font-medium">₹350</td>
                  <td className="p-4 text-center">₹350</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Maximum Occupancy</td>
                  <td className="p-4 text-center">3 Guests</td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 font-medium">3 Guests</td>
                  <td className="p-4 text-center font-bold text-[#424141]">6 Guests (Family)</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Bed Configuration</td>
                  <td className="p-4 text-center">Double Bed</td>
                  <td className="p-4 text-center bg-[#ebebeb]/60">Double Bed + Premium Bedding</td>
                  <td className="p-4 text-center">Double Bed + Flexible Setup</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Air Conditioning</td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Attached Bathroom</td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">High-Speed Wi-Fi</td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Open Balcony</td>
                  <td className="p-4 text-center text-[#424141]/50"><Minus className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 text-[#424141] font-semibold"><Check className="w-4 h-4 mx-auto" /> Private Balcony</td>
                  <td className="p-4 text-center text-[#424141]/50"><Minus className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Electric Kettle & Tea Setup</td>
                  <td className="p-4 text-center text-[#424141]/60"><Minus className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#424141]/60"><Minus className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Entertainment Display</td>
                  <td className="p-4 text-center">Smart LED TV</td>
                  <td className="p-4 text-center bg-[#ebebeb]/60">Android TV</td>
                  <td className="p-4 text-center">Large Android TV</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Toiletries & Mineral Water</td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#ebebeb]/60 text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#424141]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#424141] bg-[#ebebeb]">Booking Action</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => openBooking("Standard Double Room")}
                      className="px-3 py-1.5 bg-[#424141] text-[#FFFFFF] uppercase tracking-wider text-[10px] font-medium hover:bg-[#2e2d2d] transition-colors"
                    >
                      Enquire
                    </button>
                  </td>
                  <td className="p-4 text-center bg-[#ebebeb]/60">
                    <button
                      onClick={() => openBooking("Premium Room")}
                      className="px-3 py-1.5 bg-[#424141] text-[#FFFFFF] uppercase tracking-wider text-[10px] font-medium hover:bg-[#2e2d2d] transition-colors"
                    >
                      Enquire
                    </button>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => openBooking("Executive Room")}
                      className="px-3 py-1.5 bg-[#424141] text-[#FFFFFF] uppercase tracking-wider text-[10px] font-medium hover:bg-[#2e2d2d] transition-colors"
                    >
                      Enquire
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ============================================================ */}
        {/* HOTEL STAY POLICIES                                          */}
        {/* ============================================================ */}
        <div className="p-8 bg-[#FFFFFF] border border-[#a6a6a6]">
          <h3 className="text-xl font-serif text-[#424141] mb-4">
            Guest Stay Guidelines & Policies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#424141] leading-relaxed">
            <div className="space-y-2">
              <span className="font-semibold text-[#424141] uppercase tracking-wider block">
                Timings
              </span>
              <p>• Standard Check-in is from 12:00 PM onwards.</p>
              <p>• Standard Check-out is by 11:00 AM.</p>
              <p>• Early arrival or late departure requests can be accommodated based on prior WhatsApp notice.</p>
            </div>
            <div className="space-y-2">
              <span className="font-semibold text-[#424141] uppercase tracking-wider block">
                Identification & Guests
              </span>
              <p>• Valid government photo identification (Aadhaar, Passport, or Driving License) is required at check-in.</p>
              <p>• Please specify correct guest and child count when sending your WhatsApp enquiry.</p>
            </div>
            <div className="space-y-2">
              <span className="font-semibold text-[#424141] uppercase tracking-wider block">
                Facilities & Backup
              </span>
              <p>• 24-hour generator power backup supports in-room lighting and fans during local outages.</p>
              <p>• Free parking is available for two-wheelers and passenger vehicles on premises.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

