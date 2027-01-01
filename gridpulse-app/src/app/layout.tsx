import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GridPulse — Power Outage & Maintenance Mediator Platform",
  description: "Real-time visibility into localized power outages and scheduled grid maintenance via crowdsourced telemetry and spatial neighborhood clustering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
