import type { Metadata, Viewport } from "next";
import Shell from "@/components/Shell";
import { browserColor, skinAttrs } from "@/lib/theme";
import "./colors.css";
import "./globals.css";
import "./theme-glass.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mohamed-sallam.me"),
  title: { default: "Mohamed Sallam, frontend & CMS developer", template: "%s | Mohamed Sallam" },
  description: "Mohamed Sallam builds online stores and websites on Salla, Zid, Shopify and WordPress.",
  openGraph: { type: "website", siteName: "Mohamed Sallam" },
};
export const viewport: Viewport = { themeColor: browserColor };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...skinAttrs} suppressHydrationWarning>
      <body>
        <noscript><style>{".curtain{display:none}"}</style></noscript>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
