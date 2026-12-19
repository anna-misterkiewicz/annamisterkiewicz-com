import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Website update in progress | Anna Misterkiewicz",
  description: "Anna Misterkiewicz's website is currently being updated.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
    },
  },
};

export default function RootLayout() {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <main
          style={{
            alignItems: "center",
            background: "#0b1110",
            color: "#f0f4ef",
            display: "flex",
            minHeight: "100vh",
            padding: "32px",
          }}
        >
          <section style={{ margin: "0 auto", maxWidth: "760px", width: "100%" }}>
            <p
              style={{
                color: "#93aa9f",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.78rem",
                letterSpacing: "0.14em",
                margin: "0 0 24px",
                textTransform: "uppercase",
              }}
            >
              Anna Misterkiewicz
            </p>
            <h1
              style={{
                fontFamily: "var(--font-geist-sans)",
                fontSize: "clamp(2.4rem, 8vw, 5.8rem)",
                fontWeight: 500,
                letterSpacing: "-0.05em",
                lineHeight: 0.98,
                margin: 0,
                maxWidth: "720px",
              }}
            >
              Website update in progress.
            </h1>
            <p
              style={{
                color: "#b9c6c0",
                fontFamily: "var(--font-geist-sans)",
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                lineHeight: 1.6,
                margin: "28px 0 0",
                maxWidth: "540px",
              }}
            >
              The website is currently being worked on and will be back soon.
            </p>
          </section>
        </main>
      </body>
    </html>
  );
}
