'use client'

import React from "react";
import Link from "next/link";
import { Copyright, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold tracking-tight text-white">
              Giving Hope Foundation
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400">
              Bringing hope, humanity, and harmony to life through sustainable
              community initiatives, healthcare access, and education.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/initiatives" className="hover:text-white transition-colors">
                  Our Initiatives
                </Link>
              </li>
              <li>
                <Link href="/impacts" className="hover:text-white transition-colors">
                  Our Impacts
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href="mailto:ghf.org.in@gmail.com"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail size={16} className="shrink-0 text-neutral-400" />
                  <span>ghf.org.in@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919999999"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone size={16} className="shrink-0 text-neutral-400" />
                  <span>+91 99999999</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-neutral-400">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar (Your original snippet enhanced) */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-800/80 pt-6 sm:flex-row">
          <div>
            <p className="flex items-center gap-1.5 text-sm text-neutral-400">
              <Copyright size={16} className="shrink-0" />
              <span>
                2026 All Rights Reserved,{" "}
                <strong className="font-medium text-white">
                  Giving Hope Foundation
                </strong>
              </span>
            </p>
          </div>
          <div className="flex items-center gap-6 text-xs text-neutral-400">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
