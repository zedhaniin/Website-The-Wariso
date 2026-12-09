import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "./ui/BrandIcons";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040407]/85 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 sm:py-14 md:grid-cols-3 md:gap-10 md:px-8">
        {/* Brand & Slogan */}
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block font-display text-2xl font-extrabold tracking-tight text-white uppercase"
          >
            THE<span className="ml-1 text-[#ff2a54]">WARISO</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Lebih dari sekadar harmoni, kami merajut emosi dan cerita melalui setiap nada. High School Band.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href="https://www.instagram.com/thewariso_?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:-translate-y-0.5 hover:border-[#ff2a54] hover:bg-[#ff2a54] hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="mailto:thewarisoband@gmail.com"
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:-translate-y-0.5 hover:border-[#ff2a54] hover:bg-[#ff2a54] hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/62895385054592"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:-translate-y-0.5 hover:border-[#ff2a54] hover:bg-[#ff2a54] hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Nav */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
            Navigasi
          </h4>
          <ul className="space-y-2.5 text-sm text-zinc-400">
            <li>
              <Link href="/" className="transition hover:text-[#ff4d70]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/events" className="transition hover:text-[#ff4d70]">
                Events
              </Link>
            </li>
            <li>
              <Link href="/members" className="transition hover:text-[#ff4d70]">
                Members
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="transition hover:text-[#ff4d70]">
                Gallery
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-[0.2em] text-white uppercase">
            Hubungi Kami
          </h4>
          <div className="space-y-2.5 text-sm text-zinc-400">
            <p>
              <span className="font-semibold text-white">Email:</span>{" "}
              <a
                href="mailto:thewarisoband@gmail.com"
                className="transition hover:text-[#ff4d70]"
              >
                thewarisoband@gmail.com
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">Instagram:</span>{" "}
              <a
                href="https://www.instagram.com/thewariso_?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#ff4d70]"
              >
                @thewariso_
              </a>
            </p>
            <p>
              <span className="font-semibold text-white">WhatsApp:</span>{" "}
              <a
                href="https://wa.me/62895385054592"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#ff4d70]"
              >
                +62 895-3850-54592
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-5 text-center text-xs text-zinc-500">
        &copy; {new Date().getFullYear()} The Wariso. All rights reserved.
      </div>
    </footer>
  );
}
