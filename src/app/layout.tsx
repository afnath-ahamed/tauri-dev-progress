import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/providers/motion-provider";
import { site } from "@/config/site";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          {children}
          <footer>
            <span>Tauri Dev Portal</span>
            <span>
              An independent development journal · Built with intention.
            </span>
          </footer>
        </MotionProvider>
      </body>
    </html>
  );
}
