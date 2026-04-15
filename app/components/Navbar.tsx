"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Overview", href: "#hero" },
  { label: "Technology", href: "#technology" },
  { label: "Detection", href: "#detection" },
  { label: "Output", href: "#output" },
  { label: "Specs", href: "#specs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "glass-strong shadow-[0_1px_0_rgba(255,255,255,0.03)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex h-14 items-center justify-between">
          {/* Brand */}
          <a
            href="#hero"
            className="flex items-center gap-2 text-sm font-semibold tracking-wider text-white/90 transition-colors hover:text-white"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-gas-green shadow-[0_0_8px_rgba(0,255,178,0.5)]" />
            MQ-135
          </a>

          {/* Center Nav — Desktop */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium tracking-wide text-white/50 transition-colors duration-300 hover:text-white/90"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA — Desktop */}
          <a
            href="#specs"
            className="hidden items-center rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium text-white/70 transition-all duration-300 hover:border-gas-green/30 hover:text-gas-green md:flex"
          >
            Explore Sensor
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col gap-1 md:hidden"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-px w-5 bg-white/70 transition-all duration-300 ${
                mobileOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-white/70 transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-white/70 transition-all duration-300 ${
                mobileOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 md:hidden ${
          mobileOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="glass-strong border-t border-white/5 px-6 py-6">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-white/60 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#specs"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center rounded-full border border-gas-green/30 px-5 py-2 text-xs font-medium text-gas-green transition-all hover:bg-gas-green/10"
            >
              Explore Sensor
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
