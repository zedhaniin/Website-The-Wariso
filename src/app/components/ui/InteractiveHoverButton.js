"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function InteractiveHoverButton({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  ...props
}) {
  const isPrimary = variant === "primary";

  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full opacity-0 transition-all duration-300 group-hover:scale-[120] group-hover:opacity-100",
          isPrimary ? "bg-white" : "bg-[#ff2a54]"
        )}
      />
      <span className="relative z-10 inline-block transition-all duration-300 group-hover:translate-x-10 group-hover:opacity-0">
        {children}
      </span>
      <span
        className={cn(
          "absolute inset-0 z-10 flex -translate-x-10 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100",
          isPrimary ? "text-[#09090d]" : "text-white"
        )}
      >
        <span>{children}</span>
        <ArrowRight className="h-4 w-4" />
      </span>
    </>
  );

  const baseClasses = cn(
    "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold backdrop-blur-md transition-all duration-300",
    isPrimary
      ? "border border-[#ff2a54]/60 bg-[#ff2a54] text-white shadow-[0_6px_24px_rgba(255,42,84,0.4)] hover:shadow-[0_10px_32px_rgba(255,42,84,0.55)]"
      : "border border-white/15 bg-white/[0.05] text-white hover:border-[#ff2a54]/60",
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses} onClick={onClick} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={baseClasses} onClick={onClick} {...props}>
      {content}
    </button>
  );
}
