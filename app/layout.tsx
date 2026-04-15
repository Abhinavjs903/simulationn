import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MQ-135 Gas Sensor — Environmental Intelligence",
  description:
    "Explore the MQ-135 Gas Sensor: a precision-engineered device for real-time air quality detection. See how it works at the microscopic level through an immersive interactive experience.",
  keywords: [
    "MQ-135",
    "gas sensor",
    "air quality",
    "environmental monitoring",
    "IoT",
    "smart sensing",
  ],
  openGraph: {
    title: "MQ-135 Gas Sensor — Environmental Intelligence",
    description: "See the air. Understand the invisible.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-[#050505] text-white">{children}</body>
    </html>
  );
}
