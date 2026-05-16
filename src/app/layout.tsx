import type { Metadata, Viewport } from "next";
import { AudioProvider } from "@/components/audio/AudioProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Playtime",
  description: "Educational toddler minigames for ages 2-5.",
};

export const viewport: Viewport = {
  themeColor: "#eaf7ff",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <AudioProvider>{children}</AudioProvider>
      </body>
    </html>
  );
}
