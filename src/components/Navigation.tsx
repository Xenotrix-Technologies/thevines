"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { useBooking } from "./BookingContext";
import { HOTEL_CONFIG } from "@/data/hotelData";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Gallery", href: "/gallery" },
  { name: "Rooms", href: "/rooms" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomepage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Determine header appearance
  const isTransparent = isHomepage && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent text-[#FFFFFF] py-5"
            : "bg-[#FFFFFF] text-[#173D2B] py-3.5 border-b border-[#D5E8D5] shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="group flex flex-col focus:outline-none"
              aria-label="THE VINES ROOMS - Home"
            >
              <span
                className={`font-serif tracking-widest text-lg sm:text-xl font-semibold uppercase transition-colors ${
                  isTransparent ? "text-[#FFFFFF]" : "text-[#173D2B]"
                }`}
              >
                THE VINES
              </span>
              <span
                className={`text-[9px] tracking-[0.28em] uppercase -mt-0.5 transition-colors ${
                  isTransparent ? "text-[#C5A572]" : "text-[#285C40]"
                }`}
              >
                ROOMS · THIRUVILWAMALA
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs uppercase tracking-widest transition-all relative py-1 ${
                      isTransparent
                        ? isActive
                          ? "text-[#FFFFFF] font-semibold"
                          : "text-[#F0FFF0] hover:text-[#C5A572]"
                        : isActive
                        ? "text-[#173D2B] font-semibold"
                        : "text-[#173D2B]/80 hover:text-[#285C40]"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span
                        className={`absolute bottom-0 left-0 w-full h-[2px] ${
                          isTransparent ? "bg-[#C5A572]" : "bg-[#C5A572]"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Header Right Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href={`tel:${HOTEL_CONFIG.contact.primaryPhoneRaw}`}
                className={`text-xs tracking-wider flex items-center gap-1.5 transition-colors ${
                  isTransparent ? "text-[#F0FFF0] hover:text-[#C5A572]" : "text-[#173D2B] hover:text-[#285C40]"
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{HOTEL_CONFIG.contact.primaryPhone}</span>
              </a>

              <button
                onClick={() => openBooking()}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest font-medium transition-all group ${
                  isTransparent
                    ? "bg-[#173D2B] text-[#FFFFFF] border border-[#C5A572]/50 hover:bg-[#285C40]"
                    : "bg-[#173D2B] text-[#FFFFFF] hover:bg-[#285C40]"
                }`}
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>WhatsApp Booking</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => openBooking()}
                className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold bg-[#173D2B] text-[#FFFFFF] hover:bg-[#285C40] transition-colors"
              >
                Book
              </button>
              <button
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={`p-2 transition-colors ${
                  isTransparent ? "text-[#FFFFFF] hover:text-[#C5A572]" : "text-[#173D2B] hover:text-[#285C40]"
                }`}
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-[#173D2B]/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#FFFFFF] text-[#173D2B] shadow-2xl flex flex-col justify-between p-6 border-l border-[#D5E8D5]">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#D5E8D5]">
                <div>
                  <span className="font-serif tracking-widest text-lg font-semibold uppercase text-[#173D2B] block">
                    THE VINES
                  </span>
                  <span className="text-[9px] tracking-[0.25em] text-[#285C40] uppercase">
                    ROOMS · THIRUVILWAMALA
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#285C40] hover:text-[#173D2B] transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="py-6 space-y-4">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`block text-sm uppercase tracking-widest py-2 transition-colors border-b border-[#D5E8D5] ${
                        isActive ? "font-bold text-[#173D2B] border-[#C5A572]" : "text-[#26332B] hover:text-[#173D2B]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-[#D5E8D5] space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBooking();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#173D2B] text-[#FFFFFF] text-xs uppercase tracking-widest font-medium hover:bg-[#285C40] transition-colors group"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>WhatsApp Booking</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-xs text-[#26332B] space-y-2 pt-2">
                <a
                  href={`tel:${HOTEL_CONFIG.contact.primaryPhoneRaw}`}
                  className="flex items-center gap-2 hover:text-[#173D2B]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#285C40]" />
                  <span>{HOTEL_CONFIG.contact.primaryPhone}</span>
                </a>
                <a
                  href={`tel:${HOTEL_CONFIG.contact.secondaryPhoneRaw}`}
                  className="flex items-center gap-2 hover:text-[#173D2B]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#285C40]" />
                  <span>{HOTEL_CONFIG.contact.secondaryPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

