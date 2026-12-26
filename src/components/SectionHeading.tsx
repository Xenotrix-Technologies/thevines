import React from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  light?: boolean;
  as?: "h1" | "h2";
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
  light = false,
  as = "h2",
}: SectionHeadingProps) {
  const HeadingTag = as;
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
            light ? "text-[#bebebe]" : "text-[#424141]"
          }`}
        >
          {badge}
        </span>
      )}
      <HeadingTag
        className={`text-2xl sm:text-3xl md:text-4xl font-serif font-normal tracking-tight ${
          light ? "text-[#FFFFFF]" : "text-[#424141]"
        }`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
            light ? "text-[#bebebe]" : "text-[#424141]"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`w-12 h-[2px] mt-6 ${
          light ? "bg-[#bebebe]" : "bg-[#bebebe]"
        } ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}

