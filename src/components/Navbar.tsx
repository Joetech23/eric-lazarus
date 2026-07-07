"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#why-us", label: "Why Us" },
  { href: "/training", label: "Training" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full bg-navy/95 backdrop-blur-sm border-b border-white/10">
      <div className="section-container flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Eric Lazarus Ltd"
            width={42}
            height={42}
            className="rounded-md"
          />
          <span className="text-white font-bold text-lg leading-tight">
            Eric Lazarus<span className="text-orange"> Ltd</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/80 hover:text-orange transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+2348037802063"
            className="flex items-center gap-2 text-sm text-white/80 hover:text-orange"
          >
            <Phone size={16} />
            +234 803 780 2063
          </a>
          <a href="/#contact" className="btn-primary !py-2.5 !px-5 text-sm">
            Get a Quote
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-navy border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-orange font-medium"
            >
              {l.label}
            </a>
          ))}
          <a href="/#contact" onClick={() => setOpen(false)} className="btn-primary text-sm justify-center">
            Get a Quote
          </a>
        </div>
      )}
    </header>
  );
}
