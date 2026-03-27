import type { Metadata } from "next";
import "./globals.css";
import { AmbiencePlayer } from "@/components/AmbiencePlayer";
import { RainOverlay } from "@/components/RainOverlay";
import { ContactWidget } from "@/components/ContactWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://miyuji.com"),
  title: {
    default: "Miyuji",
    template: "%s | Miyuji"
  },
  description: "Miyuji - 弥雨迹文学工坊，轻柔背景音乐与雨声氛围网站",
  applicationName: "Miyuji",
  keywords: ["Miyuji", "弥雨迹", "文学工坊", "雨声", "氛围网站"],
  openGraph: {
    title: "Miyuji",
    description: "弥雨迹文学工坊，轻柔背景音乐与雨声氛围网站",
    url: "https://miyuji.com",
    siteName: "Miyuji",
    locale: "zh_CN",
    type: "website"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <RainOverlay />
        <AmbiencePlayer />
        <div className="page-stack">
          {children}
          <footer className="site-contact-footer">
            <div className="container site-contact-footer-inner">
              <ContactWidget />
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
