import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Brand & Slogan */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            THE<span>WARISO</span>
          </Link>
          <p className="footer-slogan">
            Lebih dari sekadar harmoni, kami merajut emosi dan cerita melalui setiap nada. High School Band.
          </p>
          <div className="footer-socials">
            <a href="https://www.instagram.com/thewariso_?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="mailto:thewarisoband@gmail.com" aria-label="Email" className="footer-social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </a>
            <a href="https://wa.me/62895385054592" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="footer-social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            </a>
          </div>
        </div>

        {/* Quick Nav */}
        <div className="footer-col">
          <h4 className="footer-col-title">Navigasi</h4>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/members">Members</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4 className="footer-col-title">Hubungi Kami</h4>
          <div className="footer-contact-info">
            <p><strong>Email:</strong> <a href="mailto:thewarisoband@gmail.com" className="footer-contact-link">thewarisoband@gmail.com</a></p>
            <p><strong>Instagram:</strong> <a href="https://www.instagram.com/thewariso_?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="footer-contact-link">@thewariso_</a></p>
            <p><strong>WhatsApp:</strong> <a href="https://wa.me/62895385054592" target="_blank" rel="noopener noreferrer" className="footer-contact-link">+62 895-3850-54592</a></p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} The Wariso. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
