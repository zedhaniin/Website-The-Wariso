import { query } from "@/lib/db";
import "./gallery.css";

export const dynamic = "force-dynamic";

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
  { id: 10, photo_url: "/images/saf-2025.jpg", caption: "Student Art Fest 2025" }
];

export default async function GalleryPage() {
  let gallery = [];
  try {
    gallery = await query("SELECT * FROM `Gallery` ORDER BY `id` DESC");
  } catch (e) {
    console.error("TiDB fetch gallery failed:", e);
  }

  const displayGallery = gallery.length > 0 ? gallery : mockGalleryFallback;

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <span className="section-tag">MEMORIES & MOMENTS</span>
        <h1 className="text-gradient">Dokumentasi <br />The Wariso</h1>
        <p>Kepingan memori dari panggung dan ruang latihan.</p>
      </div>

      <div className="masonry-grid">
        {displayGallery.map((photo) => (
          <div key={photo.id} className="masonry-item">
            <img src={photo.photo_url} alt={photo.caption || "Dokumentasi Wariso"} />
            {photo.caption && (
              <div className="masonry-overlay">
                <span className="caption">{photo.caption}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
