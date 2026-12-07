import { queryOne } from "@/lib/db";
import Link from "next/link";
import "./event-detail.css";

export const dynamic = "force-dynamic";

const fallbackEventsData = {
  "1": {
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

export default async function EventDetailPage({ params }) {
  const { id } = await params;
  const numericId = parseInt(id, 10);

  let dbEvent = null;
  if (!Number.isNaN(numericId)) {
    try {
      dbEvent = await queryOne("SELECT * FROM `Event` WHERE `id` = ?", [numericId]);
    } catch (e) {
      console.error("TiDB fetch event detail failed:", e);
    }
  }

  const fallback = fallbackEventsData[id] || fallbackEventsData["1"];
  const event = dbEvent || fallback;

  const formattedDate = event.date
    ? new Date(event.date).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const coverPhoto = event.cover_photo_url || "/images/mpp_fest.jpeg";
  const documentation =
    fallbackEventsData[id]?.documentation || [coverPhoto];

  return (
    <div className="event-detail-container">
      <div className="event-nav-bar">
        <Link href="/events" className="sleek-back-btn">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Kembali ke Events
        </Link>
      </div>

      <div className="event-detail-header">
        <span className="section-tag">EVENT ARCHIVE</span>
        <h1 className="event-detail-title text-gradient">{event.title}</h1>
        <div className="event-detail-meta">
          <span>{formattedDate}</span>
          <span className="meta-divider">•</span>
          <span>{event.location}</span>
        </div>
      </div>

      <div className="event-detail-cover glass-panel">
        <img src={coverPhoto} alt={event.title} />
      </div>

      <div className="event-detail-body glass-panel">
        <h2>Tentang Event Ini</h2>
        <p>{event.description}</p>
      </div>

      <div className="event-docs-section">
        <span
          className="section-tag"
          style={{ display: "block", textAlign: "center" }}
        >
          GALLERY
        </span>
        <h2>Foto Dokumentasi Event</h2>
        <div className="event-docs-grid">
          {documentation.map((photoUrl, index) => (
            <div key={index} className="event-doc-card glass-panel">
              <img src={photoUrl} alt={`Dokumentasi ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
