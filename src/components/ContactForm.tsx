"use client";

import React, { useState } from "react";
import { User, Mail, Phone, MessageSquare, Send, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";
import { HOTEL_CONFIG } from "@/data/hotelData";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [successMessage, setSuccessMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please enter your name (minimum 2 characters).";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = formData.phone.replace(/[^0-9]/g, "");
    if (!formData.phone.trim() || phoneDigits.length < 8) {
      newErrors.phone = "Please enter a valid phone number (at least 8 digits).";
    }

    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = "Please write a message with at least 5 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setSuccessMessage(data.message);
        setReferenceId(data.referenceId || "");
        setFormData({ name: "", email: "", phone: "", message: "" });
        setErrors({});
      } else {
        setStatus("error");
        if (data.errors) {
          setErrors(data.errors);
        }
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setStatus("error");
    }
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#a6a6a6] p-6 sm:p-10 shadow-xs">
      <div className="mb-6">
        <span className="text-[11px] uppercase tracking-widest text-[#424141] font-medium block">
          Send An Enquiry
        </span>
        <h3 className="text-xl sm:text-2xl font-serif text-[#424141] mt-1">
          How May We Assist You?
        </h3>
        <p className="text-xs text-[#424141] mt-1">
          Fill out the details below. Our hospitality desk will respond within a few hours.
        </p>
      </div>

      {status === "success" ? (
        <div className="p-6 bg-[#ebebeb] border border-[#a6a6a6] space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center gap-3 text-[#424141]">
            <CheckCircle2 className="w-5 h-5 text-[#424141]" />
            <h4 className="font-serif text-lg">Message Delivered Successfully</h4>
          </div>
          <p className="text-xs text-[#424141] leading-relaxed">
            {successMessage || "Thank you for contacting THE VINES ROOMS. We have logged your request and our management will contact you shortly."}
          </p>
          {referenceId && (
            <p className="text-[11px] font-mono text-[#424141]">
              Reference: <span className="font-bold text-[#424141]">{referenceId}</span>
            </p>
          )}

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setStatus("idle")}
              className="px-5 py-2.5 text-xs uppercase tracking-wider bg-[#424141] border border-[#424141] text-[#FFFFFF] hover:bg-[#000000] transition-colors"
            >
              Send Another Enquiry
            </button>
            <a
              href={`https://wa.me/${HOTEL_CONFIG.contact.whatsAppNumber}?text=${encodeURIComponent(
                `Hello THE VINES ROOMS, I just submitted an enquiry (Ref: ${referenceId}). Following up on WhatsApp.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs uppercase tracking-wider bg-[#424141] text-[#FFFFFF] font-medium hover:bg-[#2e2d2d] transition-colors flex items-center justify-center gap-2"
            >
              <span>Instant Follow-Up on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {status === "error" && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span>Could not send message. Please check the details below and try again.</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-[#424141] mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#424141]" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                }}
                placeholder="Your Name"
                className={`w-full pl-10 pr-4 py-2.5 text-sm bg-[#ebebeb] text-[#424141] border transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:border-[#424141] ${
                  errors.name ? "border-red-400 bg-red-50/20" : "border-[#a6a6a6]"
                }`}
              />
            </div>
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>

          {/* Email & Phone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-[#424141] mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#424141]" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 text-sm bg-[#ebebeb] text-[#424141] border transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:border-[#424141] ${
                    errors.email ? "border-red-400 bg-red-50/20" : "border-[#a6a6a6]"
                  }`}
                />
              </div>
              {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider font-medium text-[#424141] mb-1">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#424141]" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  placeholder="+91 79944 31227"
                  className={`w-full pl-10 pr-4 py-2.5 text-sm bg-[#ebebeb] text-[#424141] border transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:border-[#424141] ${
                    errors.phone ? "border-red-400 bg-red-50/20" : "border-[#a6a6a6]"
                  }`}
                />
              </div>
              {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-medium text-[#424141] mb-1">
              Message / Inquiries <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3.5 top-3 w-4 h-4 text-[#424141]" />
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: "" }));
                }}
                placeholder="Tell us about your planned arrival, questions regarding amenities, or special requests..."
                className={`w-full pl-10 pr-4 py-2.5 text-sm bg-[#ebebeb] text-[#424141] border transition-colors focus:bg-[#FFFFFF] focus:outline-none focus:border-[#424141] resize-none ${
                  errors.message ? "border-red-400 bg-red-50/20" : "border-[#a6a6a6]"
                }`}
              />
            </div>
            {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#424141] text-[#FFFFFF] text-xs uppercase tracking-widest font-medium hover:bg-[#2e2d2d] transition-colors disabled:opacity-60"
            >
              {status === "submitting" ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-[#FFFFFF] border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

