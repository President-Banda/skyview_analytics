import "./globals.css";
import SiteMotion from "@/components/SiteMotion";

export const metadata = {
  title: "SkyView Analytics Center | Cloud, Software, Training & Cybersecurity",
  description:
    "Cloud infrastructure, software and systems development, technical training, and cybersecurity services for organisations in Malawi and internationally.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><SiteMotion>{children}</SiteMotion></body>
    </html>
  );
}
