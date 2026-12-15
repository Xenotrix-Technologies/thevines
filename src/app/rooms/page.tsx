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
    <div className="pt-24 pb-20 bg-[#F0FFF0] min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 border-b border-[#D5E8D5]">
        <SectionHeading
          badge="Accommodations"
          title="Comfortable & Private Rooms"
          subtitle="Explore our thoughtfully designed room categories in Thiruvilwamala. Whether for an individual retreat, family pilgrimage, or leisure journey, find your ideal stay."
        />

        {/* Quick Room Jump Nav */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {ROOMS.map((r) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              className="px-4 py-2 text-xs uppercase tracking-wider bg-[#FFFFFF] text-[#173D2B] border border-[#D5E8D5] hover:border-[#285C40] hover:bg-[#D5E8D5]/40 transition-colors font-medium"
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
        <div className="pt-12 border-t border-[#D5E8D5]">
          <SectionHeading
            badge="Overview"
            title="Room Features & Inclusions Comparison"
            subtitle="Side-by-side comparison of amenities and capacity across our 3 room categories."
          />

          <div className="overflow-x-auto border border-[#D5E8D5] bg-[#FFFFFF] shadow-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#173D2B] text-[#FFFFFF]">
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#285C40] w-1/4">
                    Feature / Facility
                  </th>
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#285C40] text-center w-1/4">
                    Standard Double Room
                  </th>
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#285C40] text-center w-1/4 bg-[#285C40]">
                    Premium Room
                  </th>
                  <th className="p-4 uppercase tracking-widest font-semibold border-b border-[#285C40] text-center w-1/4">
                    Executive Room
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5E8D5] text-[#26332B]">
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Maximum Occupancy</td>
                  <td className="p-4 text-center">3 Guests</td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60 font-medium">3 Guests</td>
                  <td className="p-4 text-center font-bold text-[#173D2B]">6 Guests (Family)</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Bed Configuration</td>
                  <td className="p-4 text-center">Double Bed</td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60">Double Bed + Premium Bedding</td>
                  <td className="p-4 text-center">Double Bed + Flexible Setup</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Air Conditioning</td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60 text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Attached Bathroom</td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60 text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">High-Speed Wi-Fi</td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60 text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Open Balcony</td>
                  <td className="p-4 text-center text-[#285C40]/50"><Minus className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60 text-[#285C40] font-semibold"><Check className="w-4 h-4 mx-auto" /> Private Balcony</td>
                  <td className="p-4 text-center text-[#285C40]/50"><Minus className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Electric Kettle & Tea Setup</td>
                  <td className="p-4 text-center text-[#285C40]/60"><Minus className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60 text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#285C40]/60"><Minus className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Entertainment Display</td>
                  <td className="p-4 text-center">Smart LED TV</td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60">Android TV</td>
                  <td className="p-4 text-center">Large Android TV</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Toiletries & Mineral Water</td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60 text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                  <td className="p-4 text-center text-[#285C40]"><Check className="w-4 h-4 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-[#173D2B] bg-[#F0FFF0]">Booking Action</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => openBooking("Standard Double Room")}
                      className="px-3 py-1.5 bg-[#173D2B] text-[#FFFFFF] uppercase tracking-wider text-[10px] font-medium hover:bg-[#285C40] transition-colors"
                    >
                      Enquire
                    </button>
                  </td>
                  <td className="p-4 text-center bg-[#F0FFF0]/60">
                    <button
                      onClick={() => openBooking("Premium Room")}
                      className="px-3 py-1.5 bg-[#173D2B] text-[#FFFFFF] uppercase tracking-wider text-[10px] font-medium hover:bg-[#285C40] transition-colors"
                    >
                      Enquire
                    </button>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => openBooking("Executive Room")}
                      className="px-3 py-1.5 bg-[#173D2B] text-[#FFFFFF] uppercase tracking-wider text-[10px] font-medium hover:bg-[#285C40] transition-colors"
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
        <div className="p-8 bg-[#FFFFFF] border border-[#D5E8D5]">
          <h3 className="text-xl font-serif text-[#173D2B] mb-4">
            Guest Stay Guidelines & Policies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#26332B] leading-relaxed">
            <div className="space-y-2">
              <span className="font-semibold text-[#173D2B] uppercase tracking-wider block">
                Timings
              </span>
              <p>• Standard Check-in is from 12:00 PM onwards.</p>
              <p>• Standard Check-out is by 11:00 AM.</p>
              <p>• Early arrival or late departure requests can be accommodated based on prior WhatsApp notice.</p>
            </div>
            <div className="space-y-2">
              <span className="font-semibold text-[#173D2B] uppercase tracking-wider block">
                Identification & Guests
              </span>
              <p>• Valid government photo identification (Aadhaar, Passport, or Driving License) is required at check-in.</p>
              <p>• Please specify correct guest and child count when sending your WhatsApp enquiry.</p>
            </div>
            <div className="space-y-2">
              <span className="font-semibold text-[#173D2B] uppercase tracking-wider block">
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

