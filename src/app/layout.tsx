import type { Metadata, Viewport } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { siteInfo } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://levanvu.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteInfo.name} — ${siteInfo.role}`,
    template: `%s — ${siteInfo.name}`,
  },
  description: siteInfo.summary,
  keywords: [
    "Le Van Vu",
    "Full Stack Developer",
    "Software Engineer",
    "Angular Developer",
    "Node.js Developer",
    "Python Flask Developer",
    "Portfolio",
  ],
  authors: [{ name: siteInfo.name, url: siteInfo.github }],
  creator: siteInfo.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${siteInfo.name} — ${siteInfo.role}`,
    description: siteInfo.summary,
    siteName: `${siteInfo.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteInfo.name} — ${siteInfo.role}`,
    description: siteInfo.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#05070d" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: siteInfo.name,
              jobTitle: siteInfo.role,
              url: siteUrl,
              email: siteInfo.email,
              telephone: siteInfo.phone,
              address: siteInfo.location,
              sameAs: [siteInfo.github],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Nguyen Tat Thanh University",
              },
            }).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
