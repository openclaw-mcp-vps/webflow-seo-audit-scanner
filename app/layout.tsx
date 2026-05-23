import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Webflow SEO Audit Scanner – Automated SEO Audits for Webflow Sites",
  description: "Scan your Webflow site for SEO issues and get actionable fix recommendations. Built for Webflow designers, agencies, and freelancers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="de783025-c9ec-4c8c-992e-64e1ed9d4ad8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
