import "./globals.css";

export const metadata = {
  title: "SkyView Analytics Center | Cloud, Software, Training & Cybersecurity",
  description:
    "Cloud infrastructure, software and systems development, technical training, and cybersecurity services for organisations in Malawi and internationally.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
