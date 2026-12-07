import { queryOne } from "@/lib/db";
import Link from "next/link";
import "./member-detail.css";

export const dynamic = "force-dynamic";

const fallbackMembersData = {
  "1": {
    name: "Aziz",
    role: "Vocalist",
    photo_url: "/images/aziz.jpeg",
    bio: "Vokalis utama The Wariso dengan karakter suara khas dan energi panggung yang luar biasa. Selalu sukses membakar semangat para penonton di setiap festival.",
    joined: "2024",
  },
  "2": {
    name: "Fahri",
    role: "Guitarist",
    photo_url: "/images/fahri.jpeg",
    bio: "Gitaris handal penentu riff-riff melodi ikonik The Wariso. Selalu eksploratif menciptakan nada-nada segar di setiap karya band.",
    joined: "2024",
  },
  "3": {
    name: "Galang",
    role: "Drummer",
    photo_url: "/images/galang.jpeg",
    bio: "Mesin ketukan utama The Wariso. Dengan tempo presisi dan teknik bertabuh yang bertenaga, Galang memberikan nyawa pada setiap ritme lagu.",
    joined: "2024",
  },
  "4": {
    name: "Haniin",
    role: "Keyboardist",
    photo_url: "/images/haniin.jpeg",
    bio: "Pemain synthesizer dan piano yang memberikan sentuhan harmoni indah dan atmosfer megah dalam setiap aransemen lagu The Wariso.",
    joined: "2024",
  },
  "5": {
    name: "Lail",
    role: "Bassist",
    photo_url: "/images/lail.jpeg",
    bio: "Pemain bass yang menjaga groove ritme band tetap solid. Sosok tenang namun penuh kejutan di setiap aksi panggung.",
    joined: "2024",
  },
};

export default async function MemberDetailPage({ params }) {
  const { id } = await params;
  const numericId = parseInt(id, 10);

  let dbMember = null;
  if (!Number.isNaN(numericId)) {
    try {
      dbMember = await queryOne("SELECT * FROM `Member` WHERE `id` = ?", [numericId]);
    } catch (e) {
      console.error("TiDB fetch member detail failed:", e);
    }
  }

  const fallback = fallbackMembersData[id] || fallbackMembersData["1"];
  const member = dbMember || fallback;
  const joinedYear = dbMember?.createdAt
    ? String(new Date(dbMember.createdAt).getFullYear())
    : fallback.joined || "2024";

  return (
    <div className="member-detail-container">
      <div className="member-nav-bar">
        <Link href="/members" className="sleek-back-btn">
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
          Kembali ke Member
        </Link>
      </div>

      <div className="member-detail-card glass-panel">
        <div className="member-detail-image-wrapper">
          <img
            src={member.photo_url || "/images/wariso.jpeg"}
            alt={member.name}
            className="member-detail-image"
          />
        </div>

        <div className="member-detail-content">
          <h1 className="member-detail-name">{member.name}</h1>

          <div className="member-stats-row">
            <div className="stat-item">
              <span className="stat-label">Bergabung</span>
              <span className="stat-value">{joinedYear}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Peran / Posisi</span>
              <span className="stat-value">{member.role}</span>
            </div>
          </div>

          <div className="member-bio-section">
            <h3>Tentang {member.name}</h3>
            <p>{member.bio || "Anggota resmi band The Wariso."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
