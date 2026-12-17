import { query } from "@/lib/db";
import { optimizeImageUrl } from "@/lib/imageUrl";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlurFade from "../components/ui/BlurFade";
import { SpotlightCard } from "../components/ui/MagicEffects";

export const revalidate = 60;

const mockEventsFallback = [
  {
    id: 1,
    title: "Simphony Pentas Seni",
    date: new Date("2024-12-19"),
    location: "AUDITORIUM SERBAGUNA",
    description:
      "Pertunjukan malam penutup pentas seni tahunan dengan lagu-lagu aransemen spesial.",
    cover_photo_url: "/images/simphony.jpeg",
  },
  {
    id: 2,
    title: "MPP Fest 2024",
    date: new Date("2025-01-17"),
    location: "PANGGUNG UTAMA SMA",
    description:
      "Penampilan panggung penuh energi yang membakar antusiasme penonton di puncak festival sekolah.",
    cover_photo_url: "/images/mpp_fest.jpeg",
  },
  {
    id: 3,
    title: "SAF 2025 (Student Act Festival)",
    date: new Date("2025-08-15"),
    location: "SMK Negeri 1 Purwokerto",
    description:
      "Membawa nama The Wariso di festival seni antar sekolah terbesar awal tahun.",
    cover_photo_url: "/images/saf-2025.jpg",
  },
];

export default async function EventsPage() {
  let events = [];

  try {
    events = await query("SELECT * FROM `Event` ORDER BY `id` ASC");
  } catch (e) {
    console.error("TiDB fetch events failed:", e);
  }

  const displayEvents = events.length > 0 ? events : mockEventsFallback;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-24 md:px-8">
      <BlurFade className="mb-10 text-center sm:mb-14" yOffset={14}>
        <span className="section-tag">ARCHIVES &amp; STAGES</span>
        <h1 className="text-gradient mt-2 font-display text-3xl font-extrabold sm:text-5xl">
          Jejak Panggung
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm text-zinc-400 sm:mt-3 sm:text-base">
          Kumpulan penampilan panggung, momen festival, dan dokumentasi acara yang telah kami lalui.
        </p>
      </BlurFade>

      <div className="space-y-6 sm:space-y-8">
        {displayEvents.map((event, idx) => {
          const isReversed = idx % 2 === 1;
          const stageNum = String(idx + 1).padStart(2, "0");
          const fullDate = new Date(event.date)
            .toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
            .toUpperCase();

          return (
            <BlurFade key={event.id} delay={idx * 0.08} yOffset={18}>
              <Link href={`/events/${event.id}`} className="group block">
                <SpotlightCard className="overflow-hidden transition-all duration-300 hover:-translate-y-1.5">
                  <div className="grid md:grid-cols-12">
                    {/* Full-bleed Split Photo */}
                    <div
                      className={`relative aspect-[16/10] overflow-hidden bg-[#07070b] md:col-span-5 md:aspect-auto md:min-h-[260px] ${isReversed ? "md:order-2" : ""
                        }`}
                    >
                      <img
                        src={optimizeImageUrl(event.cover_photo_url, 900) || "/images/mpp_fest.jpeg"}
                        alt={event.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Event Info */}
                    <div
                      className={`flex flex-col justify-center space-y-2.5 p-5 sm:space-y-3 sm:p-9 md:col-span-7 ${isReversed ? "md:order-1" : ""
                        }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold tracking-wider text-[#ff4d70] uppercase sm:text-xs">
                          <span>{fullDate}</span>
                          <span className="text-zinc-500">•</span>
                          <span>{event.location}</span>
                        </div>
                        <span className="font-display text-2xl font-extrabold tracking-tight text-white/12 transition-colors duration-300 group-hover:text-[#ff2a54]/40 sm:text-4xl">
                          {stageNum}
                        </span>
                      </div>

                      <h2 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#ff4d70] sm:text-3xl">
                        {event.title}
                      </h2>

                      <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                        {event.description}
                      </p>

                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[#ff4d70]">
                          Lihat Detail &amp; Dokumentasi
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </BlurFade>
          );
        })}
      </div>
    </div>
  );
}
