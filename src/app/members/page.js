import { query } from "@/lib/db";
import Link from "next/link";
import "./members.css";

export const dynamic = "force-dynamic";

const mockMembersFallback = [
  { id: 1, name: "Aziz", role: "Vocalist", photo_url: "/images/aziz.jpeg", social_links: JSON.stringify({ instagram: "https://instagram.com" }) },
  { id: 2, name: "Fahri", role: "Guitarist", photo_url: "/images/fahri.jpeg", social_links: JSON.stringify({ instagram: "https://instagram.com" }) },
  { id: 3, name: "Galang", role: "Drummer", photo_url: "/images/galang.jpeg", social_links: JSON.stringify({ instagram: "https://instagram.com" }) },
  { id: 4, name: "Haniin", role: "Keyboardist", photo_url: "/images/haniin.jpeg", social_links: JSON.stringify({ instagram: "https://instagram.com" }) },
  { id: 5, name: "Lail", role: "Bassist", photo_url: "/images/lail.jpeg", social_links: JSON.stringify({ instagram: "https://instagram.com" }) }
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
    <div className="members-container">
      <div className="members-header">
        <span className="section-tag">THE LINEUP</span>
        <h1 className="text-gradient">Anggota The Wariso</h1>
        <p>Formasi utama musisi The Wariso</p>
      </div>
      
      <div className="members-grid">
        {displayMembers.map((member) => {
          let igLink = "";
          let ttLink = "";

          try {
            const links = typeof member.social_links === "string" ? JSON.parse(member.social_links) : member.social_links;
            if (links?.instagram) {
              const raw = links.instagram.trim();
              igLink = raw.startsWith("http") ? raw : `https://instagram.com/${raw.replace('@', '')}`;
            }
            if (links?.tiktok) {
              const raw = links.tiktok.trim();
              ttLink = raw.startsWith("http") ? raw : `https://tiktok.com/@${raw.replace('@', '')}`;
            }
          } catch(err) {}

          return (
            <div key={member.id} className="member-card glass-panel">
              <Link href={`/members/${member.id}`} className="member-photo-link">
                <img src={member.photo_url || "/images/wariso.jpeg"} alt={member.name} className="member-photo" />
                <div className="member-role-badge">{member.role}</div>
              </Link>
              
              <div className="member-info">
                <Link href={`/members/${member.id}`}>
                  <h3 className="member-name">{member.name}</h3>
                </Link>
                
                <div className="member-socials">
                  {igLink && (
                    <a href={igLink} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="Instagram">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                  )}
                  {ttLink && (
                    <a href={ttLink} target="_blank" rel="noopener noreferrer" className="social-icon-btn" title="TikTok">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
                    </a>
                  )}
                  <Link href={`/members/${member.id}`} className="social-icon-btn profile-btn" title="Detail Profile">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
