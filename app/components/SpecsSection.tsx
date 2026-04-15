"use client";

const SPECS = [
  {
    label: "Target Gases",
    value: "NH₃, NOx, Benzene, Smoke, CO₂",
    icon: "🧪",
  },
  {
    label: "Detection Range",
    value: "10 – 1000 ppm",
    icon: "📊",
  },
  {
    label: "Operating Voltage",
    value: "5V DC",
    icon: "⚡",
  },
  {
    label: "Heating Voltage",
    value: "5V AC/DC",
    icon: "🔥",
  },
  {
    label: "Load Resistance",
    value: "Adjustable",
    icon: "🔧",
  },
  {
    label: "Response Time",
    value: "< 1 second",
    icon: "⏱️",
  },
  {
    label: "Heater Power",
    value: "≤ 800mW",
    icon: "💡",
  },
  {
    label: "Output Type",
    value: "Analog (0–5V)",
    icon: "📡",
  },
];

const APPLICATIONS = [
  "Indoor Air Quality Monitoring",
  "Industrial Safety Systems",
  "Smart Home Automation",
  "HVAC Control Systems",
  "Environmental Research",
  "Portable Gas Detectors",
];

export default function SpecsSection() {
  return (
    <section
      id="specs"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      {/* Subtle top gradient separator */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gas-green/70">
            Technical Specifications
          </p>
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            style={{ color: "rgba(255,255,255,0.92)" }}
          >
            Built for precision.
          </h2>
          <p
            className="mx-auto mt-4 max-w-lg text-base"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            Every specification engineered for reliable, real-time environmental
            sensing.
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {SPECS.map((spec, i) => (
            <div
              key={spec.label}
              className="spec-card group p-4 sm:p-5"
              style={{
                animationDelay: `${i * 0.05}s`,
              }}
            >
              <span className="mb-3 block text-xl sm:text-2xl">{spec.icon}</span>
              <p
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                {spec.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-white/90 sm:text-base">
                {spec.value}
              </p>
            </div>
          ))}
        </div>

        {/* Applications */}
        <div className="mt-20">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-gas-green/70">
              Applications
            </p>
            <h3
              className="text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: "rgba(255,255,255,0.9)" }}
            >
              Powering intelligent environments.
            </h3>
          </div>

          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {APPLICATIONS.map((app, i) => (
              <div
                key={app}
                className="flex items-center gap-3 rounded-xl border border-white/[0.04] bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:border-gas-green/20 hover:bg-white/[0.04]"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span className="inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gas-green/60" />
                <span className="text-xs font-medium text-white/60 sm:text-sm">
                  {app}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
