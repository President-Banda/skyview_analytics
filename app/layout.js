import "./globals.css";
import localFont from "next/font/local";
import SiteMotion from "@/components/SiteMotion";

const instrumentSans = localFont({
  src: "./fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  weight: "400 700",
  display: "swap",
});

export const metadata = {
  title: "SkyView Analytics Center | Cloud, Software, Training & Cybersecurity",
  description:
    "Cloud infrastructure, software and systems development, technical training, and cybersecurity services for organisations in Malawi and internationally.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body><SiteMotion>{children}</SiteMotion></body>
    </html>
  );
}
