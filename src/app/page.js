import { query } from "@/lib/db";
import { optimizeImageUrl } from "@/lib/imageUrl";
import Link from "next/link";
import { ArrowRight, Flame, Music2 } from "lucide-react";
import RotatingText from "./components/ui/RotatingText";
import AnimatedContent from "./components/ui/AnimatedContent";
import AccordionGallery from "./components/ui/AccordionGallery";
import TiltedCard from "./components/ui/TiltedCard";
import InteractiveHoverButton from "./components/ui/InteractiveHoverButton";
import { SpotlightCard } from "./components/ui/MagicEffects";

export const revalidate = 60;

const fallbackMembers = [
  { id: 1, name: "Aziz", role: "Vocalist", photo_url: "/images/aziz.jpeg" },
  { id: 2, name: "Fahri", role: "Guitarist", photo_url: "/images/fahri.jpeg" },
  { id: 3, name: "Galang", role: "Drummer", photo_url: "/images/galang.jpeg" },
  { id: 4, name: "Haniin", role: "Keyboardist", photo_url: "/images/haniin.jpeg" },
  { id: 5, name: "Lail", role: "Bassist", photo_url: "/images/lail.jpeg" },
];

const marqueeImages = [
  { src: "/images/aziz.jpeg", alt: "Aziz" },
  { src: "/images/fahri.jpeg", alt: "Fahri" },
  { src: "/images/galang.jpeg", alt: "Galang" },
  { src: "/images/haniin.jpeg", alt: "Haniin" },
  { src: "/images/lail.jpeg", alt: "Lail" },
  { src: "/images/mpp_fest.jpeg", alt: "MPP Fest" },
  { src: "/images/rehearsal.jpeg", alt: "Rehearsal" },
];

const timelineItems = [
  {
    date: "Awal 2024",
    title: "Awal Terbentuk",
    description:
      "Berawal dari ruang musik sekolah dan keinginan bersama untuk berkarya, formasi utama The Wariso resmi berdiri.",
  },
  {
    date: "Oktober 2024",
    title: "Panggung Pertama di MPP Fest",
    description:
      "Penampilan panggung perdana yang membakar semangat penonton dan menjadi titik awal perjalanan panggung band.",
  },
  {
    date: "November 2024",
    title: "Simphony Pentas Seni",
    description:
      "Mengisi malam penutup pentas seni tahunan dengan aransemen lagu Rock & Pop spesial.",
  },
  {
    date: "Februari 2025",
    title: "Student Art Fest (SAF 2025)",
    description:
      "Membawa nama sekolah di ajang festival seni antar sekolah terbesar awal tahun.",
  },
];

const portalItems = [
  {
    href: "/events",
    tag: "STAGES",
    title: "Stages & Events",
    description: "Rekam jejak aksi panggung, venue, dan euforia penonton dari festival ke festival.",
    cta: "Lihat Jadwal & Arsip",
    image: "/images/mpp_fest.jpeg",
  },
  {
    href: "/members",
    tag: "LINEUP",
    title: "The Members",
    description: "Mengenal lebih dekat formasi, peran instrumen, dan cerita musisi di balik The Wariso.",
    cta: "Kenali Personil",
    image: "/images/haniin.jpeg",
  },
  {
    href: "/gallery",
    tag: "ARCHIVE",
    title: "Exclusive Gallery",
    description: "Momen tak terduga, dari ruang latihan studio hingga sorot lampu panggung.",
    cta: "Buka Galeri",
    image: "/images/rehearsal.jpeg",
  },
];

export default async function Home() {
  let members = [];
  try {
    members = await query("SELECT * FROM `Member` ORDER BY `id` ASC");
  } catch (e) {
    console.error("TiDB fetch home members failed:", e);
  }

  const displayMembers = members.length > 0 ? members : fallbackMembers;

  return (
    <div className="space-y-16 overflow-x-clip pb-20 sm:space-y-24 sm:pb-24">
      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-8 sm:px-6 sm:pt-12 md:grid-cols-12 md:gap-10 md:px-8 md:pt-20">
        <AnimatedContent className="space-y-5 sm:space-y-6 md:col-span-7" yOffset={24}>
          <h1 className="font-display text-[2.05rem] leading-[1.06] font-extrabold tracking-tight uppercase sm:text-5xl lg:text-[2.85rem] xl:text-[3.45rem]">
            <span className="text-gradient block sm:whitespace-nowrap">
              WELCOME TO
            </span>
            <span className="text-gradient-primary block drop-shadow-[0_0_24px_rgba(255,42,84,0.3)] sm:whitespace-nowrap">
              THE WARISO
            </span>
          </h1>

          {/* RotatingText Sub-heading */}
          <div className="flex flex-wrap items-center gap-2 text-base font-medium text-zinc-200 sm:gap-2.5 sm:text-xl">
            <span className="text-zinc-400">Merajut energi lewat</span>
            <RotatingText
              texts={[
                "Cover Songs",
                "Live Anthems",
                "Stage Performs",
                "Memorable Experience",
              ]}
              rotationInterval={2600}
              pillClassName="rounded-xl border border-[#ff2a54]/45 bg-[#ff2a54]/15 px-3 py-1 font-display text-sm font-bold text-[#ff8fa3] shadow-[0_0_20px_rgba(255,42,84,0.2)] sm:px-3.5 sm:text-lg"
            />
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-lg">
            Lebih dari sekadar harmoni, kami merajut emosi dan cerita melalui setiap nada. Rasakan panggung dan energi musik tak terlupakan bersama kami.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4 sm:pt-2">
            <InteractiveHoverButton
              href="/events"
              variant="primary"
              className="px-5 py-3 text-xs sm:px-7 sm:py-3.5 sm:text-sm"
            >
              Live Performances
            </InteractiveHoverButton>
            <InteractiveHoverButton
              href="/gallery"
              variant="secondary"
              className="px-5 py-3 text-xs sm:px-7 sm:py-3.5 sm:text-sm"
            >
              Explore Gallery
            </InteractiveHoverButton>
          </div>
        </AnimatedContent>

        {/* Hero Visual (ReactBits TiltedCard + Glassmorphic floating cards) */}
        <AnimatedContent delay={0.12} className="relative md:col-span-5" yOffset={28}>
          <TiltedCard rotateAmplitude={12} scaleOnHover={1.03}>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0b0b10] shadow-[0_28px_70px_rgba(0,0,0,0.8)] sm:rounded-3xl">
              <img
                src="/images/wariso.jpeg"
                alt="The Wariso Performance"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </TiltedCard>

          {/* Floating Stat Card 1 (Top Right) */}
          <div className="animate-float-slow pointer-events-none absolute top-3 right-2 z-20 flex items-center gap-2.5 rounded-xl border border-white/12 bg-black/55 px-3 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:top-6 sm:-right-6 sm:gap-3.5 sm:rounded-2xl sm:bg-black/45 sm:px-4 sm:py-3">
            <Music2 className="h-4 w-4 shrink-0 text-[#ff2a54] sm:h-5 sm:w-5" />
            <div>
              <p className="font-display text-xs font-bold leading-tight text-white sm:text-sm">
                Est. 2024
              </p>
              <p className="text-[11px] font-medium text-[#ff4d70] sm:text-xs">
                School Band
              </p>
            </div>
          </div>

          {/* Floating Stat Card 2 (Lower Left) */}
          <div className="animate-float-delayed pointer-events-none absolute bottom-3 left-2 z-20 flex items-center gap-2.5 rounded-xl border border-white/12 bg-black/55 px-3 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:bottom-10 sm:-left-7 sm:gap-3.5 sm:rounded-2xl sm:bg-black/45 sm:px-4 sm:py-3">
            <Flame className="h-4 w-4 shrink-0 text-[#ff2a54] sm:h-5 sm:w-5" />
            <div>
              <p className="font-display text-xs font-bold leading-tight text-white sm:text-sm">
                5+
              </p>
              <p className="text-[11px] font-medium text-[#ff4d70] sm:text-xs">
                Live Shows
              </p>
            </div>
          </div>
        </AnimatedContent>
      </section>

      {/* Band Profile & Story Section */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {[
            {
              num: "01",
              title: "Siapa The Wariso?",
              desc: "Berawal dari ruang musik sekolah dan keinginan mengabadikan momen bersama, The Wariso tumbuh menjadi wadah ekspresi bermusik kami.",
            },
            {
              num: "02",
              title: "Genre & Karakter",
              desc: "Kombinasi energi Energetic Rock, Pop, dan balada emosional yang siap membakar panggung pensi maupun festival lokal.",
            },
            {
              num: "03",
              title: "Misi & Visi",
              desc: "Mengabadikan setiap momen kebersamaan lewat lagu, aksi panggung, dan memori dokumentasi yang tak lekang oleh waktu.",
            },
          ].map((card, i) => (
            <AnimatedContent key={card.num} delay={i * 0.08}>
              <SpotlightCard className="h-full p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-bold text-white">
                    {card.title}
                  </h3>
                  <span className="font-display text-4xl font-extrabold tracking-tight text-[#ff2a54]/30">
                    {card.num}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {card.desc}
                </p>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </section>

      {/* Full-Width Infinite Image Marquee */}
      <section className="space-y-5 overflow-hidden sm:space-y-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-5 sm:flex-row sm:items-end sm:px-6 md:px-8">
          <div>
            <span className="section-tag">SNAPSHOTTED MOMENTS</span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Dokumentasi Panggung &amp; Latihan
            </h2>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-white transition hover:text-[#ff4d70] sm:text-sm"
          >
            Klik foto untuk buka galeri
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="relative w-full overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-4 sm:py-5">
          <div className="animate-marquee gap-3 px-2 sm:gap-4">
            {[...marqueeImages, ...marqueeImages].map((img, i) => (
              <Link
                key={`${img.alt}-${i}`}
                href="/gallery"
                className="group relative block h-36 w-52 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:h-52 sm:w-76"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover grayscale brightness-75 transition-all duration-500 group-hover:scale-108 group-hover:grayscale-0 group-hover:brightness-100 group-active:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band Milestone & Journey Timeline */}
      <section className="mx-auto max-w-5xl px-5 sm:px-6 md:px-8">
        <AnimatedContent className="mb-10 text-center sm:mb-12">
          <span className="section-tag">OUR JOURNEY</span>
          <h2 className="text-gradient mt-2 font-display text-3xl font-bold sm:text-4xl">
            Linimasa &amp; Milestones
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
            Langkah demi langkah perjalanan The Wariso dari ruang latihan hingga panggung festival.
          </p>
        </AnimatedContent>

        <div className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-gradient-to-b before:from-[#ff2a54] before:via-[#ff2a54]/40 before:to-transparent sm:space-y-6 md:before:left-1/2">
          {timelineItems.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <AnimatedContent
                key={item.title}
                delay={idx * 0.07}
                className={`relative flex items-center pl-10 sm:pl-12 md:pl-0 ${isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
              >
                <span className="absolute left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#ff2a54] bg-[#030305] shadow-[0_0_12px_#ff2a54] md:left-1/2" />
                <SpotlightCard
                  className={`w-full p-5 sm:p-6 md:w-[calc(50%-2rem)] ${isLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                >
                  <span className="block text-xs font-bold tracking-widest text-[#ff4d70] uppercase">
                    {item.date}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </SpotlightCard>
              </AnimatedContent>
            );
          })}
        </div>
      </section>

      {/* Featured Members Showcase Preview */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <AnimatedContent className="mb-8 text-center sm:mb-10">
          <span className="section-tag">LINEUP BAND</span>
          <h2 className="text-gradient mt-2 font-display text-3xl font-bold sm:text-4xl">
            Anggota The Wariso
          </h2>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            Klik member untuk melihat biodata dan peran mereka dalam band.
          </p>
        </AnimatedContent>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {displayMembers.map((member, idx) => {
            const isLastOdd =
              displayMembers.length % 2 === 1 &&
              idx === displayMembers.length - 1;
            return (
              <AnimatedContent
                key={member.id}
                delay={idx * 0.06}
                className={isLastOdd ? "col-span-2 sm:col-span-1" : ""}
              >
                <Link href={`/members/${member.id}`} className="group block">
                  <SpotlightCard className="overflow-hidden hover:-translate-y-1.5">
                    <div
                      className={`relative overflow-hidden ${isLastOdd ? "aspect-[16/10] sm:aspect-[3/4]" : "aspect-[3/4]"
                        }`}
                    >
                      <img
                        src={optimizeImageUrl(member.photo_url, 600) || "/images/wariso.jpeg"}
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-[#030305]/20 to-transparent" />
                      <div className="absolute right-0 bottom-0 left-0 p-3.5 sm:p-4">
                        <h4 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#ff4d70] sm:text-lg">
                          {member.name}
                        </h4>
                        <span className="text-xs font-medium text-zinc-300">
                          {member.role}
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </AnimatedContent>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <InteractiveHoverButton
            href="/members"
            variant="secondary"
            className="px-6 py-3 text-xs sm:px-7 sm:py-3.5 sm:text-sm"
          >
            Lihat Semua Profil Member
          </InteractiveHoverButton>
        </div>
      </section>

      {/* Portal Navigation — Accordion Gallery */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8">
        <AnimatedContent className="mb-8 text-center sm:mb-10">
          <span className="section-tag">NAVIGATION</span>
          <h2 className="text-gradient mt-2 font-display text-3xl font-bold sm:text-4xl">
            Jelajahi Portal
          </h2>
          <p className="mt-2 text-sm text-zinc-400 sm:text-base">
            Arahkan kursor atau klik panel untuk menjelajahi setiap sisi The Wariso.
          </p>
        </AnimatedContent>

        <AnimatedContent delay={0.08}>
          <AccordionGallery items={portalItems} />
        </AnimatedContent>
      </section>
    </div>
  );
}
