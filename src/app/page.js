import { query } from "@/lib/db";
import Link from "next/link";
import "./page.css";

export const dynamic = "force-dynamic";

const fallbackMembers = [
  { id: 1, name: "Aziz", role: "Vocalist", photo_url: "/images/aziz.jpeg" },
  { id: 2, name: "Fahri", role: "Guitarist", photo_url: "/images/fahri.jpeg" },
  { id: 3, name: "Galang", role: "Drummer", photo_url: "/images/galang.jpeg" },
  { id: 4, name: "Haniin", role: "Keyboardist", photo_url: "/images/haniin.jpeg" },
  { id: 5, name: "Lail", role: "Bassist", photo_url: "/images/lail.jpeg" },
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
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span> High School Band
          </div>
          <h1 className="hero-title">
            <span className="text-gradient">Welcome to</span><br />
            <span className="text-gradient-primary">The Wariso</span>
          </h1>
          <p className="hero-subtitle">
            Lebih dari sekadar harmoni, kami merajut emosi dan cerita melalui setiap nada. Rasakan panggung dan energi musik tak terlupakan bersama kami.
          </p>
          <div className="hero-buttons">
            <Link href="/events" className="btn-primary">
              Live Performances
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
            <Link href="/gallery" className="btn-secondary">
              Explore Gallery
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img src="/images/wariso.jpeg" alt="The Wariso Performance" className="hero-image" />
            <div className="hero-image-glare"></div>
          </div>

          {/* Floating UI Elements */}
          <div className="floating-card float-1 glass-panel">
            <div className="float-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff2a54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
            </div>
            <div className="float-text">
              <strong>Est. 2024</strong>
              <span>School Band</span>
            </div>
          </div>

          <div className="floating-card float-2 glass-panel">
            <div className="float-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff2a54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>
            </div>
            <div className="float-text">
              <strong>5+</strong>
              <span>Live Shows</span>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Image Slider Section (Clickable to Gallery) */}
      <section className="marquee-section">
        <div className="marquee-header">
          <span className="section-tag">SNAPSHOTTED MOMENTS</span>
          <h2>Dokumentasi panggung & Latihan <Link href="/gallery" className="marquee-link-label">(Klik foto untuk buka galeri &rarr;)</Link></h2>
        </div>
        <div className="marquee-container">
          <div className="marquee-content">
            <Link href="/gallery"><img src="/images/aziz.jpeg" alt="Aziz" /></Link>
            <Link href="/gallery"><img src="/images/fahri.jpeg" alt="Fahri" /></Link>
            <Link href="/gallery"><img src="/images/galang.jpeg" alt="Galang" /></Link>
            <Link href="/gallery"><img src="/images/haniin.jpeg" alt="Haniin" /></Link>
            <Link href="/gallery"><img src="/images/lail.jpeg" alt="Lail" /></Link>
            <Link href="/gallery"><img src="/images/mpp_fest.jpeg" alt="MPP Fest" /></Link>
            <Link href="/gallery"><img src="/images/rehearsal.jpeg" alt="Rehearsal" /></Link>

            {/* Duplicate for seamless infinite loop */}
            <Link href="/gallery"><img src="/images/aziz.jpeg" alt="Aziz" /></Link>
            <Link href="/gallery"><img src="/images/fahri.jpeg" alt="Fahri" /></Link>
            <Link href="/gallery"><img src="/images/galang.jpeg" alt="Galang" /></Link>
            <Link href="/gallery"><img src="/images/haniin.jpeg" alt="Haniin" /></Link>
            <Link href="/gallery"><img src="/images/lail.jpeg" alt="Lail" /></Link>
            <Link href="/gallery"><img src="/images/mpp_fest.jpeg" alt="MPP Fest" /></Link>
            <Link href="/gallery"><img src="/images/rehearsal.jpeg" alt="Rehearsal" /></Link>
          </div>
        </div>
      </section>

      {/* Band Profile & Story Section */}
      <section className="story-section">
        <div className="story-grid">
          <div className="story-card glass-panel">
            <span className="story-number">01</span>
            <h3>Siapa The Wariso?</h3>
            <p>Berawal dari ruang musik sekolah dan keinginan mengabadikan momen bersama, The Wariso tumbuh menjadi wadah ekspresi bermusik kami.</p>
          </div>
          <div className="story-card glass-panel">
            <span className="story-number">02</span>
            <h3>Genre & Karakter</h3>
            <p>Kombinasi energi Energetic Rock, Pop, dan balada emosional yang siap membakar panggung pensi maupun festival lokal.</p>
          </div>
          <div className="story-card glass-panel">
            <span className="story-number">03</span>
            <h3>Misi & Visi</h3>
            <p>Mengabadikan setiap momen kebersamaan lewat lagu, aksi panggung, dan memori dokumentasi yang tak lekang oleh waktu.</p>
          </div>
        </div>
      </section>

      {/* Band Milestone & Journey Timeline */}
      <section className="timeline-section">
        <div className="section-header">
          <span className="section-tag">OUR JOURNEY</span>
          <h2 className="text-gradient">Linimasa & Milestones</h2>
          <p>Langkah demi langkah perjalanan The Wariso dari ruang latihan hingga panggung festival.</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">Awal 2024</span>
              <h3>Awal Terbentuk</h3>
              <p>Berawal dari ruang musik sekolah dan keinginan bersama untuk berkarya, formasi utama The Wariso resmi berdiri.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">Oktober 2024</span>
              <h3>Panggung Pertama di MPP Fest</h3>
              <p>Penampilan panggung perdana yang membakar semangat penonton dan menjadi titik awal perjalanan panggung band.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">November 2024</span>
              <h3>Simphony Pentas Seni</h3>
              <p>Mengisi malam penutup pentas seni tahunan dengan aransemen lagu Rock & Pop spesial.</p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-date">Februari 2025</span>
              <h3>Student Art Fest (SAF 2025)</h3>
              <p>Membawa nama sekolah di ajang festival seni antar sekolah terbesar awal tahun.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Members Showcase Preview */}
      <section className="preview-members-section">
        <div className="section-header">
          <span className="section-tag">LINEUP BAND</span>
          <h2 className="text-gradient">Anggota The Wariso</h2>
          <p>Klik member untuk melihat biodata dan peran mereka dalam band.</p>
        </div>

        <div className="members-quick-grid">
          {displayMembers.map((member) => (
            <Link key={member.id} href={`/members/${member.id}`} className="member-quick-card glass-panel">
              <img src={member.photo_url || "/images/wariso.jpeg"} alt={member.name} />
              <div className="member-quick-info">
                <h4>{member.name}</h4>
                <span>{member.role}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center" style={{ marginTop: '2rem' }}>
          <Link href="/members" className="btn-secondary">Lihat Semua Profil Member &rarr;</Link>
        </div>
      </section>

      {/* Interactive Features Preview */}
      <section className="preview-section">
        <div className="section-header">
          <span className="section-tag">NAVIGATION</span>
          <h2 className="text-gradient">Jelajahi Portal</h2>
        </div>

        <div className="preview-grid">
          <Link href="/events" className="preview-card glass-panel group">
            <div className="preview-card-bg" style={{ backgroundImage: "url('/images/mpp_fest.jpeg')" }}></div>
            <div className="preview-card-content">
              <h3>Stages & Events</h3>
              <p>Rekam jejak aksi panggung dan euforia penonton.</p>
              <span className="preview-link">Lihat Jadwal &rarr;</span>
            </div>
          </Link>

          <Link href="/members" className="preview-card glass-panel group">
            <div className="preview-card-bg" style={{ backgroundImage: "url('/images/haniin.jpeg')" }}></div>
            <div className="preview-card-content">
              <h3>The Members</h3>
              <p>Mengenal lebih dekat formasi dan musisi di balik The Wariso.</p>
              <span className="preview-link">Kenali Kami &rarr;</span>
            </div>
          </Link>

          <Link href="/gallery" className="preview-card glass-panel group">
            <div className="preview-card-bg" style={{ backgroundImage: "url('/images/rehearsal.jpeg')" }}></div>
            <div className="preview-card-content">
              <h3>Exclusive Gallery</h3>
              <p>Momen tak terduga, dari studio latihan hingga sorot lampu panggung.</p>
              <span className="preview-link">Buka Galeri &rarr;</span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
