import { query, queryOne } from "@/lib/db";
import { optimizeImageUrl } from "@/lib/imageUrl";
import { parseSocialItems } from "@/lib/socials";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BlurFade from "../../components/ui/BlurFade";
import { SpotlightCard } from "../../components/ui/MagicEffects";
import SocialFollowPills from "./SocialFollowPills";

export const revalidate = 60;

const fallbackMembersList = [
  {
    id: 1,
    name: "Aziz",
    role: "Vocalist",
    photo_url: "/images/aziz.jpeg",
    social_links: JSON.stringify({ instagram: "@aziz_wariso", tiktok: "@aziz_wariso" }),
    bio: "Vokalis utama The Wariso dengan karakter suara khas dan energi panggung yang luar biasa. Selalu sukses membakar semangat para penonton di setiap festival.",
  },
  {
    id: 2,
    name: "Fahri",
    role: "Guitarist",
    photo_url: "/images/fahri.jpeg",
    social_links: JSON.stringify({ instagram: "@fahri_wariso", tiktok: "@fahri_wariso" }),
    bio: "Gitaris handal penentu riff-riff melodi ikonik The Wariso. Selalu eksploratif menciptakan nada-nada segar di setiap karya band.",
  },
  {
    id: 3,
    name: "Galang",
    role: "Drummer",
    photo_url: "/images/galang.jpeg",
    social_links: JSON.stringify({ instagram: "@galang_wariso", tiktok: "@galang_wariso" }),
    bio: "Mesin ketukan utama The Wariso. Dengan tempo presisi dan teknik bertabuh yang bertenaga, Galang memberikan nyawa pada setiap ritme lagu.",
  },
  {
    id: 4,
    name: "Haniin",
    role: "Keyboardist",
    photo_url: "/images/haniin.jpeg",
    social_links: JSON.stringify({ instagram: "@haniin_wariso", tiktok: "@haniin_wariso" }),
    bio: "Pemain synthesizer dan piano yang memberikan sentuhan harmoni indah dan atmosfer megah dalam setiap aransemen lagu The Wariso.",
  },
  {
    id: 5,
    name: "Lail",
    role: "Bassist",
    photo_url: "/images/lail.jpeg",
    social_links: JSON.stringify({ instagram: "@lail_wariso", tiktok: "@lail_wariso" }),
    bio: "Pemain bass yang menjaga groove ritme band tetap solid. Sosok tenang namun penuh kejutan di setiap aksi panggung.",
  },
];

const fallbackEvents = [
  {
    id: 1,
    title: "Simphony Pentas Seni",
    date: new Date("2024-12-19"),
    location: "AUDITORIUM SERBAGUNA",
    cover_photo_url: "/images/simphony.jpeg",
  },
  {
    id: 2,
    title: "MPP Fest 2024",
    date: new Date("2025-01-17"),
    location: "PANGGUNG UTAMA SMA",
    cover_photo_url: "/images/mpp_fest.jpeg",
  },
  {
    id: 3,
    title: "SAF 2025 (Student Act Festival)",
    date: new Date("2025-08-15"),
    location: "SMK Negeri 1 Purwokerto",
    cover_photo_url: "/images/saf-2025.jpg",
  },
];

export default async function MemberDetailPage({ params }) {
  const { id } = await params;
  const numericId = parseInt(id, 10);

  let dbMember = null;
  let allMembers = [];
  let events = [];

  try {
    if (!Number.isNaN(numericId)) {
      dbMember = await queryOne("SELECT * FROM `Member` WHERE `id` = ?", [numericId]);
    }
    allMembers = await query("SELECT * FROM `Member` ORDER BY `id` ASC");
    events = await query(
      "SELECT `id`, `title`, `date`, `location`, `cover_photo_url` FROM `Event` ORDER BY `id` ASC LIMIT 3"
    );
  } catch (e) {
    console.error("TiDB fetch member detail failed:", e);
  }

  const lineup = allMembers.length > 0 ? allMembers : fallbackMembersList;
  const member =
    dbMember ||
    lineup.find((m) => String(m.id) === String(id)) ||
    lineup[0];

  const currentIndex = lineup.findIndex((m) => m.id === member.id);
  const memberNum = String((currentIndex >= 0 ? currentIndex : 0) + 1).padStart(2, "0");
  const prevMember =
    lineup.length > 1
      ? lineup[(currentIndex - 1 + lineup.length) % lineup.length]
      : null;
  const nextMember =
    lineup.length > 1 ? lineup[(currentIndex + 1) % lineup.length] : null;

  const displayEvents = events.length > 0 ? events : fallbackEvents;
  const socialItems = parseSocialItems(member.social_links);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-6 pb-20 sm:px-6 sm:pt-8 sm:pb-24 md:px-8">
      {/* Top Bar: Back Button */}
      <div className="mb-5 sm:mb-6">
        <Link
          href="/members"
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-white/30 hover:bg-white/10 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Kembali ke Members
        </Link>
      </div>

      {/* Main Full-Bleed Split Member Card (flexible height, photo matches content height) */}
      <BlurFade yOffset={16}>
        <SpotlightCard className="overflow-hidden">
          <div className="grid md:min-h-[360px] md:grid-cols-12">
            {/* Full-bleed Photo — stretches cleanly to match flexible right column */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#07070b] md:col-span-5 md:aspect-auto md:h-full">
              <img
                src={optimizeImageUrl(member.photo_url, 900) || "/images/wariso.jpeg"}
                alt={member.name}
                decoding="async"
                className="h-full w-full object-cover object-[50%_20%] md:absolute md:inset-0"
              />
            </div>

            {/* Clean Flexible Info Layout */}
            <div className="flex flex-col justify-center space-y-4 p-5 sm:p-8 lg:p-9 md:col-span-7">
              {/* Name + Numbering + Stats */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
                    {member.name}
                  </h1>
                  <span className="font-display text-3xl font-extrabold tracking-tight text-white/15 sm:text-4xl">
                    {memberNum}
                  </span>
                </div>

                <div className="flex flex-wrap gap-6 sm:gap-8">
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Bergabung
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-bold text-white sm:text-base">
                      2024
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                      Peran / Posisi
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-bold text-white sm:text-base">
                      {member.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Divider + Bio */}
              <div className="border-t border-white/10 pt-3.5 sm:pt-4">
                <h2 className="font-display text-base font-bold text-white sm:text-lg">
                  Tentang {member.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400 sm:text-[0.95rem]">
                  {member.bio || "Anggota resmi band The Wariso."}
                </p>
              </div>

              {/* Follow Member on + Expanding Circular Icons */}
              <SocialFollowPills
                memberName={member.name}
                socials={socialItems}
              />
            </div>
          </div>
        </SpotlightCard>
      </BlurFade>

      {/* Stage History Together */}
      <BlurFade delay={0.1} yOffset={16} className="mt-12 space-y-5 sm:mt-16 sm:space-y-6">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="section-tag">STAGE ARCHIVES</span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Panggung Bersama The Wariso
            </h2>
          </div>
          <Link
            href="/events"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-white transition hover:text-[#ff4d70]"
          >
            Semua Event
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {displayEvents.map((ev) => (
            <Link key={ev.id} href={`/events/${ev.id}`} className="group block">
              <SpotlightCard className="overflow-hidden transition-all duration-300 hover:-translate-y-1.5">
                <div className="aspect-[16/10] overflow-hidden bg-[#07070b]">
                  <img
                    src={optimizeImageUrl(ev.cover_photo_url, 600) || "/images/mpp_fest.jpeg"}
                    alt={ev.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-bold tracking-wider text-[#ff4d70] uppercase">
                    {new Date(ev.date).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <h3 className="mt-1 truncate font-display text-lg font-bold text-white transition-colors group-hover:text-[#ff4d70]">
                    {ev.title}
                  </h3>
                  <p className="truncate text-xs text-zinc-400">{ev.location}</p>
                </div>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </BlurFade>

      {/* Compact Symmetrical Prev / Next Member Bar */}
      {prevMember && nextMember && (
        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-7 sm:mt-12 sm:flex sm:items-center sm:justify-between sm:gap-4 sm:pt-8">
          <Link
            href={`/members/${prevMember.id}`}
            className="group inline-flex min-w-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-2 pr-4 pl-2 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] sm:gap-3 sm:pr-5 sm:pl-2.5"
          >
            <img
              src={prevMember.photo_url || "/images/wariso.jpeg"}
              alt={prevMember.name}
              className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-9 sm:w-9"
            />
            <div className="min-w-0 text-left">
              <span className="block text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                Sebelumnya
              </span>
              <span className="inline-flex max-w-full items-center gap-1 font-display text-xs font-bold text-white group-hover:text-[#ff4d70] sm:gap-1.5 sm:text-sm">
                <ArrowLeft className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-1" />
                <span className="truncate">{prevMember.name}</span>
              </span>
            </div>
          </Link>

          <Link
            href={`/members/${nextMember.id}`}
            className="group ml-auto inline-flex min-w-0 items-center justify-end gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-2 pr-2 pl-4 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] sm:gap-3 sm:pr-2.5 sm:pl-5"
          >
            <div className="min-w-0 text-right">
              <span className="block text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                Selanjutnya
              </span>
              <span className="inline-flex max-w-full items-center gap-1 font-display text-xs font-bold text-white group-hover:text-[#ff4d70] sm:gap-1.5 sm:text-sm">
                <span className="truncate">{nextMember.name}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <img
              src={nextMember.photo_url || "/images/wariso.jpeg"}
              alt={nextMember.name}
              className="h-8 w-8 shrink-0 rounded-full object-cover sm:h-9 sm:w-9"
            />
          </Link>
        </div>
      )}
    </div>
  );
}
