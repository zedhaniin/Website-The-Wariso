import { query } from "@/lib/db";
import Link from "next/link";
import "./events.css";

export const dynamic = "force-dynamic";

const mockEventsFallback = [
  {
    id: 1,
    title: "Simphony Pentas Seni",
    date: new Date("2024-12-19"),
    location: "AUDITORIUM SERBAGUNA",
    description: "Pertunjukan malam penutup pentas seni tahunan dengan lagu-lagu aransemen spesial.",
    cover_photo_url: "/images/simphony.jpeg"
  },
  {
    id: 2,
    title: "MPP Fest 2024",
    date: new Date("2025-01-17"),
    location: "PANGGUNG UTAMA SMA",
    description: "Penampilan panggung penuh energi yang membakar antusiasme penonton di puncak festival sekolah.",
    cover_photo_url: "/images/mpp_fest.jpeg"
  },
  {
    id: 3,
    title: "SAF 2025 (Student Act Festival)",
    date: new Date("2025-08-15"),
    location: "SMK Negeri 1 Purwokerto",
    description: "Membawa nama The Wariso di festival seni antar sekolah terbesar awal tahun.",
    cover_photo_url: "/images/saf-2025.jpg"
  }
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
    <div className="events-container">
      <div className="events-header">
        <span className="section-tag">ARCHIVES & STAGES</span>
        <h1 className="text-gradient">Jejak Panggung</h1>
        <p>Kumpulan penampilan panggung dan dokumentasi acara yang telah kami lalui.</p>
      </div>

      <div className="events-list">
        {displayEvents.map((event) => (
          <Link key={event.id} href={`/events/${event.id}`} className="event-card glass-panel">
            <div className="event-image-container">
              <img src={event.cover_photo_url || "/images/mpp_fest.jpeg"} alt={event.title} className="event-image" />
            </div>

            <div className="event-content">
              <div className="event-meta">
                <span>{new Date(event.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }).toUpperCase()}</span>
                <span className="dot">•</span>
                <span>{event.location}</span>
              </div>
              <h2 className="event-title">{event.title}</h2>
              <p className="event-description">{event.description}</p>

              <div className="event-link-text">
                Lihat Detail & Dokumentasi
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "6px" }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
