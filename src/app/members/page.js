import { query } from "@/lib/db";
import Link from "next/link";
import { User } from "lucide-react";
import AnimatedContent from "../components/ui/AnimatedContent";
import { SpotlightCard } from "../components/ui/MagicEffects";
import { InstagramIcon, TikTokIcon } from "../components/ui/BrandIcons";

export const dynamic = "force-dynamic";

const mockMembersFallback = [
  { id: 1, name: "Aziz", role: "Vocalist", photo_url: "/images/aziz.jpeg", social_links: JSON.stringify({ instagram: "@aziz_wariso" }) },
  { id: 2, name: "Fahri", role: "Guitarist", photo_url: "/images/fahri.jpeg", social_links: JSON.stringify({ instagram: "@fahri_wariso" }) },
  { id: 3, name: "Galang", role: "Drummer", photo_url: "/images/galang.jpeg", social_links: JSON.stringify({ instagram: "@galang_wariso" }) },
  { id: 4, name: "Haniin", role: "Keyboardist", photo_url: "/images/haniin.jpeg", social_links: JSON.stringify({ instagram: "@haniin_wariso" }) },
  { id: 5, name: "Lail", role: "Bassist", photo_url: "/images/lail.jpeg", social_links: JSON.stringify({ instagram: "@lail_wariso" }) },
];

export default async function MembersPage() {
  let members = [];
  try {
    members = await query("SELECT * FROM `Member` ORDER BY `id` ASC");
  } catch (e) {
    console.error("TiDB fetch members failed:", e);
  }

  const displayMembers = members.length > 0 ? members : mockMembersFallback;

  return (
    <div className="mx-auto max-w-7xl px-6 pt-12 pb-24 md:px-8">
      <AnimatedContent className="mb-12 text-center">
        <span className="section-tag">THE LINEUP</span>
        <h1 className="text-gradient mt-2 font-display text-4xl font-extrabold sm:text-5xl">
          Anggota The Wariso
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
          Formasi utama musisi di balik setiap aksi panggung The Wariso.
        </p>
      </AnimatedContent>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayMembers.map((member, idx) => {
          let igLink = "";
          let ttLink = "";

          try {
            const links =
              typeof member.social_links === "string"
                ? JSON.parse(member.social_links)
                : member.social_links;
            if (links?.instagram) {
              const raw = links.instagram.trim();
              igLink = raw.startsWith("http")
                ? raw
                : `https://instagram.com/${raw.replace("@", "")}`;
            }
            if (links?.tiktok) {
              const raw = links.tiktok.trim();
              ttLink = raw.startsWith("http")
                ? raw
                : `https://tiktok.com/@${raw.replace("@", "")}`;
            }
          } catch {}

          return (
            <AnimatedContent key={member.id} delay={idx * 0.06}>
              <SpotlightCard className="group flex h-full flex-col overflow-hidden hover:-translate-y-1.5">
                <Link
                  href={`/members/${member.id}`}
                  className="relative block aspect-[4/5] overflow-hidden"
                >
                  <img
                    src={member.photo_url || "/images/wariso.jpeg"}
                    alt={member.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-transparent" />
                </Link>

                <div className="flex flex-1 items-center justify-between gap-4 p-5">
                  <Link href={`/members/${member.id}`} className="group/name">
                    <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover/name:text-[#ff4d70]">
                      {member.name}
                    </h3>
                    <span className="mt-0.5 block text-sm font-medium text-zinc-400 transition-colors group-hover/name:text-zinc-200">
                      {member.role}
                    </span>
                  </Link>

                  <div className="flex items-center gap-2">
                    {igLink && (
                      <a
                        href={igLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Instagram"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-[#ff2a54] hover:bg-[#ff2a54] hover:text-white"
                      >
                        <InstagramIcon className="h-4 w-4" />
                      </a>
                    )}
                    {ttLink && (
                      <a
                        href={ttLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="TikTok"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-[#ff2a54] hover:bg-[#ff2a54] hover:text-white"
                      >
                        <TikTokIcon className="h-4 w-4" />
                      </a>
                    )}
                    <Link
                      href={`/members/${member.id}`}
                      title="Detail Profile"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-[#ff2a54] hover:bg-[#ff2a54] hover:text-white"
                    >
                      <User className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          );
        })}
      </div>
    </div>
  );
}
