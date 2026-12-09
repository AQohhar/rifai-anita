import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { JakartaFont } from "@/style/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmad-anitalia-2026.thankfulcamel256.chatgpt.site"),
  title: "Ahmad Rifa'i & Anitalia | Undangan Pernikahan",
  description:
    "Undangan pernikahan Ahmad Rifa'i dan drg. Anitalia Sukma Permata Sari, Minggu 27 Desember 2026 di Bale Agung, Dusun Semilir.",
  openGraph: {
    type: "website",
    title: "Ahmad Rifa'i & Anitalia | Undangan Pernikahan",
    description: "Minggu, 27 Desember 2026 · Bale Agung, Dusun Semilir",
    locale: "id_ID",
    images: [{ url: "/wedding/HMZ01434.JPG", width: 2400, height: 1600, alt: "Ahmad dan Anitalia" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <body className={JakartaFont.className}>
        <Script id="wedding-theme-init" strategy="beforeInteractive">
          {`(() => {
            const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
            let saved = null;
            try { saved = localStorage.getItem("ahmad-anitalia-theme-preference-v2"); } catch {}
            document.documentElement.dataset.theme = saved === "dark" || saved === "light" ? saved : systemDark ? "dark" : "light";
          })();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
