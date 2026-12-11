import localFont from "next/font/local";
import "./globals.css";

// Main typeface for the whole site (navigation, body copy, buttons).
const mangabird = localFont({
  src: [
    { path: "../../public/fonts/mangabirdsans-thin.otf", weight: "200", style: "normal" },
    { path: "../../public/fonts/mangabirdsans-regular.otf", weight: "400", style: "normal" },
    { path: "../../public/fonts/mangabirdsans-bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-mangabird",
  display: "swap",
});

// Secondary script face, available as the `font-perfecto` utility.
const perfecto = localFont({
  src: "../../public/fonts/PerfectoCalligraphy.ttf",
  variable: "--font-perfecto-face",
  display: "swap",
});

// Script face for the "Boutique Living" style headings (`font-script`).
const andasia = localFont({
  src: "../../public/fonts/Andasia.ttf",
  variable: "--font-andasia-face",
  display: "swap",
});

export const metadata = {
  title: "Hausen Developments | The Benchmark in Boutique Living",
  description:
    "Design-led homes built with integrity, discipline and a promise to deliver more than expected.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${mangabird.variable} ${perfecto.variable} ${andasia.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
