import type { Metadata } from "next";
import "./globals.css";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Your Name — Blog & Tools",
    template: "%s — Your Name"
  },
  description: "A personal blog and curated tools collection.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Your Name — Blog & Tools",
    description: "A personal blog and curated tools collection.",
    type: "website"
  }
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <NavBar />
        <main className="py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
