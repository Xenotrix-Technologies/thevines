import React from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  light?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
  light = false,
}: SectionHeadingProps) {
  const alignmentClass =
    align === "center"
      ? "text-center items-center mx-auto"
      : align === "right"
      ? "text-right items-end ml-auto"
      : "text-left items-start";

  return (
    <div className={`flex flex-col max-w-3xl mb-12 sm:mb-16 ${alignmentClass} ${className}`}>
      {badge && (
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.25em] mb-2.5 block ${
            light ? "text-[#C5A572]" : "text-[#285C40]"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-serif font-normal tracking-tight ${
          light ? "text-[#FFFFFF]" : "text-[#173D2B]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
            light ? "text-[#F0FFF0]" : "text-[#26332B]"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`w-12 h-[2px] mt-6 ${
          light ? "bg-[#C5A572]" : "bg-[#C5A572]"
        } ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}

