import Link from 'next/link';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="navbar-logo">
          THE<span>WARISO</span>
        </Link>
        <ul className="navbar-menu">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/events">Events</Link></li>
          <li><Link href="/members">Members</Link></li>
          <li><Link href="/gallery">Gallery</Link></li>
        </ul>
      </div>
    </nav>
  );
}
