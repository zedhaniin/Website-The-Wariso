import { query } from "@/lib/db";
import { optimizeImageUrl } from "@/lib/imageUrl";
import BlurFade from "../components/ui/BlurFade";
import Masonry from "../components/ui/Masonry";

export const revalidate = 60;

const mockGalleryFallback = [
  { id: 1, photo_url: "/images/wariso.jpeg", caption: "The Wariso Full Formasi" },
  { id: 2, photo_url: "/images/haniin.jpeg", caption: "Haniin in Action" },
  { id: 3, photo_url: "/images/aziz.jpeg", caption: "Aziz Vocalist" },
  { id: 4, photo_url: "/images/fahri.jpeg", caption: "Fahri Solo Guitar" },
  { id: 5, photo_url: "/images/galang.jpeg", caption: "Galang Drummer" },
  { id: 6, photo_url: "/images/lail.jpeg", caption: "Lail Bassist" },
  { id: 7, photo_url: "/images/mpp_fest.jpeg", caption: "Panggung MPP Fest" },
  { id: 8, photo_url: "/images/rehearsal.jpeg", caption: "Latihan Studio" },
  { id: 9, photo_url: "/images/simphony.jpeg", caption: "Pensi Simphony" },
  { id: 10, photo_url: "/images/saf-2025.jpg", caption: "Student Art Fest 2025" },
];

export default async function GalleryPage() {
  let gallery = [];
  try {
    gallery = await query("SELECT * FROM `Gallery` ORDER BY `id` DESC");
  } catch (e) {
    console.error("TiDB fetch gallery failed:", e);
  }

  const displayGallery = (
    gallery.length > 0 ? gallery : mockGalleryFallback
  ).map((item) => ({
    ...item,
    photo_url: optimizeImageUrl(item.photo_url, 900),
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12 sm:pb-24 md:px-8">
      <BlurFade className="mb-8 text-center sm:mb-12" yOffset={14}>
        <span className="section-tag">MEMORIES &amp; MOMENTS</span>
        <h1 className="text-gradient mt-2 font-display text-3xl font-extrabold sm:text-5xl">
          Dokumentasi The Wariso
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm text-zinc-400 sm:mt-3 sm:text-base">
          Kepingan memori dari panggung dan ruang latihan. Ketuk foto untuk melihat ukuran penuh.
        </p>
      </BlurFade>

      <Masonry items={displayGallery} />
    </div>
  );
}
