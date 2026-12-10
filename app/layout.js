import "./globals.css";
import localFont from "next/font/local";
import SiteMotion from "@/components/SiteMotion";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 800",
  display: "swap",
});

export const metadata = {
  title: "SkyView Analytics Center | Cloud, Software, Training & Cybersecurity",
  description:
    "Cloud infrastructure, software and systems development, technical training, and cybersecurity services for organisations in Malawi and internationally.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body><SiteMotion>{children}</SiteMotion></body>
    </html>
  );
}
