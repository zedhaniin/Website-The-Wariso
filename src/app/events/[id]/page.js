import { query, queryOne } from "@/lib/db";
import { optimizeImageUrl } from "@/lib/imageUrl";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlurFade from "../../components/ui/BlurFade";
import { SpotlightCard } from "../../components/ui/MagicEffects";
import EventDocsGrid from "./EventDocsGrid";
import LineupAccordion from "./LineupAccordion";

export const revalidate = 60;

const fallbackEventsData = {
  "1": {
    id: 1,
    title: "Simphony Pentas Seni",
    date: "2024-12-19",
    location: "AUDITORIUM SERBAGUNA",
    description:
      "Pertunjukan malam penutup pentas seni tahunan dengan lagu-lagu aransemen spesial.",
    cover_photo_url: "/images/simphony.jpeg",
    documentation: [
      "/images/simphony.jpeg",
      "/images/simphony-2.jpeg",
      "/images/rehearsal.jpeg",
      "/images/wariso.jpeg",
    ],
  },
  "2": {
    id: 2,
    title: "MPP Fest 2024",
    date: "2025-01-17",
    location: "PANGGUNG UTAMA SMA",
    description:
      "Penampilan panggung penuh energi yang membakar antusiasme penonton di puncak festival sekolah.",
    cover_photo_url: "/images/mpp_fest.jpeg",
    documentation: [
      "/images/mpp_fest.jpeg",
      "/images/rehearsal.jpeg",
      "/images/simphony.jpeg",
      "/images/wariso.jpeg",
    ],
  },
  "3": {
    id: 3,
    title: "SAF 2025 (Student Act Festival)",
    date: "2025-08-15",
    location: "SMK Negeri 1 Purwokerto",
    description:
      "Membawa nama The Wariso di festival seni antar sekolah terbesar awal tahun.",
    cover_photo_url: "/images/saf-2025.jpg",
    documentation: [
      "/images/saf-2025.jpg",
      "/images/simphony-2.jpeg",
      "/images/haniin-2.jpeg",
      "/images/lail-2.jpeg",
    ],
  },
};

const fallbackMembers = [
  { id: 1, name: "Aziz", role: "Vocalist", photo_url: "/images/aziz.jpeg" },
  { id: 2, name: "Fahri", role: "Guitarist", photo_url: "/images/fahri.jpeg" },
  { id: 3, name: "Galang", role: "Drummer", photo_url: "/images/galang.jpeg" },
  { id: 4, name: "Haniin", role: "Keyboardist", photo_url: "/images/haniin.jpeg" },
  { id: 5, name: "Lail", role: "Bassist", photo_url: "/images/lail.jpeg" },
];

export default async function EventDetailPage({ params }) {
  const { id } = await params;
  const numericId = parseInt(id, 10);

  let dbEvent = null;
  let members = [];

  try {
    if (!Number.isNaN(numericId)) {
      dbEvent = await queryOne("SELECT * FROM `Event` WHERE `id` = ?", [numericId]);
    }
    members = await query(
      "SELECT `id`, `name`, `role`, `photo_url` FROM `Member` ORDER BY `id` ASC"
    );
  } catch (e) {
    console.error("TiDB fetch event detail failed:", e);
  }

  const fallback = fallbackEventsData[id] || fallbackEventsData["1"];
  const event = dbEvent || fallback;

  let parsedLineup = [];
  if (event.lineup) {
    try {
      const arr = typeof event.lineup === "string" ? JSON.parse(event.lineup) : event.lineup;
      if (Array.isArray(arr) && arr.length > 0) parsedLineup = arr;
    } catch { }
  }

  let parsedDocs = [];
  if (event.documentation) {
    try {
      const arr =
        typeof event.documentation === "string"
          ? JSON.parse(event.documentation)
          : event.documentation;
      if (Array.isArray(arr) && arr.length > 0) parsedDocs = arr;
    } catch { }
  }

  const displayMembers = (
    parsedLineup.length > 0
      ? parsedLineup
      : members.length > 0
        ? members
        : fallbackMembers
  ).map((m) => ({ ...m, photo_url: optimizeImageUrl(m.photo_url, 700) }));

  const formattedDate = event.date
    ? new Date(event.date)
      .toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
      .toUpperCase()
    : "";

  const coverPhoto = optimizeImageUrl(event.cover_photo_url, 1200) || "/images/mpp_fest.jpeg";
  const documentation = (
    parsedDocs.length > 0
      ? parsedDocs
      : fallbackEventsData[id]?.documentation || [coverPhoto]
  ).map((u) => optimizeImageUrl(u, 1000));
  const stageNum = !Number.isNaN(numericId)
    ? String(numericId).padStart(2, "0")
    : "01";

  return (
    <div className="mx-auto max-w-6xl px-5 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-24 md:px-8">
      {/* Back Button */}
      <div className="mb-6 sm:mb-8">
        <Link
          href="/events"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/10 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Kembali ke Events
        </Link>
      </div>

      {/* Main Split Stage Card (matching /events theme) */}
      <BlurFade yOffset={16}>
        <SpotlightCard className="overflow-hidden">
          <div className="grid md:grid-cols-12">
            {/* Full-bleed Primary Stage Photo */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#07070b] md:col-span-6 md:aspect-auto md:min-h-[380px]">
              <img
                src={coverPhoto}
                alt={event.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Stage Title, Date, Location & About Event */}
            <div className="flex flex-col justify-center space-y-4 p-5 sm:space-y-5 sm:p-10 md:col-span-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold tracking-wider text-[#ff4d70] uppercase sm:text-xs">
                    <span>{formattedDate}</span>
                    <span className="text-zinc-500">•</span>
                    <span>{event.location}</span>
                  </div>
                </div>
                <span className="font-display text-3xl font-extrabold tracking-tight text-white/15 sm:text-4xl">
                  {stageNum}
                </span>
              </div>

              <h1 className="text-gradient font-display text-2xl font-extrabold sm:text-4xl">
                {event.title}
              </h1>

              <div className="border-t border-white/10 pt-4 sm:pt-5">
                <h2 className="font-display text-xs font-bold tracking-wider text-zinc-300 uppercase sm:text-sm">
                  Tentang Event Ini
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:mt-2.5 sm:text-base">
                  {event.description}
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </BlurFade>

      {/* Event Documentation Photos */}
      <BlurFade delay={0.08} yOffset={16} className="mt-12 space-y-5 sm:mt-16 sm:space-y-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="section-tag">DOCUMENTATION</span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Foto Dokumentasi Event
            </h2>
          </div>
          <p className="text-xs text-zinc-400 sm:text-sm">
            Klik foto untuk melihat ukuran penuh
          </p>
        </div>

        <EventDocsGrid photos={documentation} eventTitle={event.title} />
      </BlurFade>

      {/* Final Section: Stage Lineup Accordion Gallery */}
      <BlurFade delay={0.14} yOffset={16} className="mt-12 space-y-5 sm:mt-16 sm:space-y-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="section-tag">STAGE LINEUP</span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Formasi Panggung
            </h2>
          </div>
          <p className="text-xs text-zinc-400 sm:text-sm">
            Arahkan kursor atau ketuk panel untuk melihat nama &amp; posisi saat pentas
          </p>
        </div>

        <LineupAccordion members={displayMembers} />
      </BlurFade>
    </div>
  );
}
