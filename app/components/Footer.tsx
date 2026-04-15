"use client";

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] py-12">
      {/* Separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-gas-green shadow-[0_0_8px_rgba(0,255,178,0.5)]" />
            <span className="text-sm font-semibold tracking-wider text-white/60">
              MQ-135
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href="#hero"
              className="text-xs text-white/30 transition-colors hover:text-white/60"
            >
              Overview
            </a>
            <a
              href="#technology"
              className="text-xs text-white/30 transition-colors hover:text-white/60"
            >
              Technology
            </a>
            <a
              href="#specs"
              className="text-xs text-white/30 transition-colors hover:text-white/60"
            >
              Specifications
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} MQ-135 Sensor Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
