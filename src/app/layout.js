import "./globals.css";

export const metadata = {
  title: "Undangan Pernikahan Ahmad Rizky & Siti Rahayu",
  description:
    "Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir di hari istimewa kami.",
  openGraph: {
    title: "Undangan Pernikahan Ahmad Rizky & Siti Rahayu",
    description:
      "Dengan penuh kebahagiaan, kami mengundang Anda untuk hadir di hari istimewa kami.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
