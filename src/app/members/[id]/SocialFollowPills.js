"use client";

import { useRef, useState } from "react";
import { InstagramIcon, TikTokIcon } from "../../components/ui/BrandIcons";
import { cn } from "@/lib/utils";

export default function SocialFollowPills({ memberName, igUrl, ttUrl }) {
  const [expandedKey, setExpandedKey] = useState(null);
  const lastPointerType = useRef("mouse");

  const items = [
    igUrl && {
      key: "instagram",
      label: "Instagram",
      href: igUrl,
      icon: InstagramIcon,
    },
    ttUrl && {
      key: "tiktok",
      label: "TikTok",
      href: ttUrl,
      icon: TikTokIcon,
    },
  ].filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="space-y-3 pt-1">
      <p className="font-display text-lg font-bold text-white">
        Follow {memberName} on
      </p>

      <div className="flex flex-wrap items-center gap-3">
        {items.map((item) => {
          const Icon = item.icon;
          const isOpen = expandedKey === item.key;

          return (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.label} ${memberName}`}
              onPointerDown={(e) => {
                lastPointerType.current = e.pointerType || "mouse";
              }}
              onMouseEnter={() => {
                if (lastPointerType.current !== "touch") {
                  setExpandedKey(item.key);
                }
              }}
              onMouseLeave={() => {
                if (lastPointerType.current !== "touch") {
                  setExpandedKey(null);
                }
              }}
              onClick={(e) => {
                if (lastPointerType.current === "touch" && !isOpen) {
                  e.preventDefault();
                  setExpandedKey(item.key);
                }
              }}
              className={cn(
                "group inline-flex h-10 items-center overflow-hidden rounded-full border transition-all duration-300 ease-out",
                isOpen
                  ? "border-[#ff2a54] bg-[#ff2a54] px-4 text-white shadow-[0_6px_20px_rgba(255,42,84,0.4)]"
                  : "border-white/15 bg-white/[0.04] px-[11px] text-zinc-300 hover:border-[#ff2a54] hover:bg-[#ff2a54] hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0 transition-colors duration-300",
                  isOpen ? "text-white" : "text-zinc-300 group-hover:text-white"
                )}
              />
              <span
                className={cn(
                  "overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-300 ease-out",
                  isOpen
                    ? "ml-2 max-w-[110px] opacity-100"
                    : "ml-0 max-w-0 opacity-0"
                )}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
