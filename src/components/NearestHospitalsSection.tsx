"use client";

import React from "react";
import { NEAREST_HOSPITALS_CLINICS, HOTEL_CONFIG } from "@/data/hotelData";
import SectionHeading from "@/components/SectionHeading";
import { Hospital, Stethoscope, Phone, MapPin, ExternalLink } from "lucide-react";

export default function NearestHospitalsSection() {
  return (
    <section
      id="hospitals-clinics"
      className="py-20 sm:py-24 bg-neutral-50 border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Medical & Emergency Care"
          title="Nearest Hospitals & Clinics"
          subtitle="Quick access to trusted healthcare centers, clinics, and emergency medical support near THE VINES ROOMS in Thiruvilwamala."
        />

        {NEAREST_HOSPITALS_CLINICS.length > 0 ? (
          <div
            className={`grid gap-6 ${
              NEAREST_HOSPITALS_CLINICS.length === 1
                ? "grid-cols-1 max-w-lg mx-auto"
                : NEAREST_HOSPITALS_CLINICS.length === 2
                ? "grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {NEAREST_HOSPITALS_CLINICS.map((facility) => {
              const Icon = facility.category === "Clinic" ? Stethoscope : Hospital;
              const CardWrapper = facility.mapsUrl ? "a" : "div";
              const linkProps = facility.mapsUrl
                ? {
                    href: facility.mapsUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": `Get Google Maps directions to ${facility.name}`,
                  }
                : {};

              return (
                <CardWrapper
                  key={facility.id}
                  {...linkProps}
                  className="group bg-[#d9d9d9] p-6 border border-neutral-200 rounded-[19px] shadow-xs hover:border-neutral-400 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 border border-neutral-200 rounded-md text-[10px] uppercase tracking-widest font-semibold text-neutral-800">
                        <Icon className="w-3.5 h-3.5 text-neutral-700" />
                        <span>{facility.category}</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">
                        {facility.distanceOrType}
                      </span>
                    </div>

                    <h3 className="text-base font-serif font-medium text-neutral-950 group-hover:underline underline-offset-4">
                      {facility.name}
                    </h3>

                    {facility.description && (
                      <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                        {facility.description}
                      </p>
                    )}

                    {facility.address && (
                      <p className="text-sm text-neutral-500 mt-3 flex items-start gap-1.5">
                        <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                        <span>{facility.address}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                    {facility.phone ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.location.href = `tel:${facility.phone!.replace(/\s+/g, "")}`;
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-800 hover:text-neutral-950 hover:underline underline-offset-4"
                      >
                        <Phone className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{facility.phone}</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-neutral-400">Nearby Care</span>
                    )}

                    {facility.mapsUrl && (
                      <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-medium text-neutral-700 group-hover:text-neutral-950 underline underline-offset-4">
                        <span>Directions</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                </CardWrapper>
              );
            })}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-[#d9d9d9] p-8 border border-dashed border-neutral-300 rounded-[19px] text-center space-y-3">
            <div className="w-11 h-11 mx-auto flex items-center justify-center bg-neutral-100 border border-neutral-200 rounded-[12px] text-neutral-700">
              <Hospital className="w-5 h-5" />
            </div>
            <h3 className="text-base font-serif font-medium text-neutral-900">
              Hospital & Clinic Directory Ready
            </h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Verified details of nearby hospitals and clinics are being updated. For immediate medical
              assistance or local transport support during your stay, please contact our front desk at{" "}
              <a
                href={`tel:${HOTEL_CONFIG.contact.primaryPhoneRaw}`}
                className="font-medium text-neutral-900 underline underline-offset-4"
              >
                {HOTEL_CONFIG.contact.primaryPhone}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
