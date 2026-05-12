import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "1099 Compliance Tracker — Track Contractor Payments",
  description: "Monitor contractor payments across platforms and never miss a 1099 filing deadline. Automatic $600 threshold alerts for small businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3c445dbc-8a92-4244-abbe-4ed541476847"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
