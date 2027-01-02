"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/hotelData";
import SectionHeading from "@/components/SectionHeading";
import { Plus, Minus } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function FaqSection() {
  // Allow multiple FAQs to be toggled open simultaneously, defaulting to first FAQ open
  const [openIds, setOpenIds] = useState<string[]>(["faq-1"]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-20 sm:py-28 bg-[#ebebeb] border-b border-[#a6a6a6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Frequently Asked Questions"
          title="Essential Answers for Your Visit"
          subtitle="Everything you need to know about arrival timings, on-site dining, facilities, and property policies in Thiruvilwamala."
        />

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className={`border rounded-[19px] overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? "border-[#424141] bg-[#FFFFFF] shadow-xs"
                    : "border-[#a6a6a6] bg-[#FFFFFF]/90 hover:border-[#424141]/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer select-none group"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-serif text-[#424141] font-medium group-hover:text-[#000000] transition-colors">
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 flex items-center justify-center border rounded-full flex-shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-[#424141] text-[#FFFFFF] border-[#424141]"
                        : "bg-[#ebebeb] border-[#a6a6a6] text-[#424141] group-hover:border-[#424141]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 pointer-events-none" />
                    ) : (
                      <Plus className="w-4 h-4 pointer-events-none" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#424141] leading-relaxed border-t border-[#a6a6a6] bg-[#FFFFFF] animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Help Note */}
        <div className="mt-10 p-6 bg-[#FFFFFF] border border-[#a6a6a6] rounded-[19px] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="text-base sm:text-sm font-serif font-medium text-[#424141]">
              Have a special request or unlisted question?
            </h3>
            <p className="text-sm text-[#424141] mt-1">
              Our 24-hour hospitality team is available on WhatsApp to assist right away.
            </p>
          </div>
          <a
            href={getGeneralWhatsAppUrl("I have a quick query before reserving a room.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#424141] text-[#FFFFFF] text-xs uppercase tracking-widest font-medium hover:bg-[#2e2d2d] transition-colors whitespace-nowrap group rounded-lg"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] group-hover:scale-110 transition-transform" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

