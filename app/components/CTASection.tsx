"use client";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-24 sm:py-32">
      {/* Subtle separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="h-[400px] w-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(0,255,178,0.04) 0%, rgba(5,5,5,0) 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[800px] px-6 text-center lg:px-10">
        {/* Accent line */}
        <div className="mx-auto mb-8 h-px w-16 bg-gradient-to-r from-gas-green to-gas-yellow opacity-40" />

        <h2
          className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
          style={{ color: "rgba(255,255,255,0.92)" }}
        >
          Monitor what matters.
        </h2>

        <p
          className="mx-auto mt-5 max-w-md text-base sm:text-lg"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          MQ-135. Built for awareness.
          <br />
          Powering smart environments, safety systems, and automation.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#specs"
            className="cta-button-primary inline-flex items-center rounded-full px-8 py-3 text-sm font-semibold tracking-wide transition-all"
          >
            Explore Applications
            <svg
              className="ml-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>

          <a
            href="#specs"
            className="cta-button inline-flex items-center rounded-full px-8 py-3 text-sm font-medium tracking-wide text-white/70 transition-all"
          >
            View Specifications
          </a>
        </div>
      </div>
    </section>
  );
}
