import Link from "next/link";
import { siteInfo, socialLinks } from "@/data/site";
import { Container } from "@/components/ui/container";
import { SocialIcon } from "@/components/ui/social-icon";
import { BackToTop } from "@/components/layout/back-to-top";

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Tech Stack", href: "/tech-stack" },
  { label: "Coding Journey", href: "/coding-journey" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border/70">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-2">
          <Link href="/#home" className="font-display text-xl font-semibold">
            <span className="text-gradient">Le Van Vu</span>
          </Link>
          <p className="max-w-sm text-sm text-muted">{siteInfo.tagline}</p>
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors hover:text-accent hover:border-accent/50"
              >
                <SocialIcon icon={link.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/70">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/70">
            Get In Touch
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm text-muted">
            <li>{siteInfo.location}</li>
            <li>
              <a href={`mailto:${siteInfo.email}`} className="transition-colors hover:text-accent">
                {siteInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${siteInfo.phone}`} className="transition-colors hover:text-accent">
                {siteInfo.phone}
              </a>
            </li>
          </ul>
          <a
            href={siteInfo.resumeUrl}
            download
            className="mt-1 text-sm font-medium text-accent transition-colors hover:text-accent-2"
          >
            Download CV →
          </a>
        </div>
      </Container>

      <div className="border-t border-border/70">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-center text-xs text-muted sm:text-left">
            © {new Date().getFullYear()} Le Van Vu. All rights reserved. Designed &amp; Developed by Le Van Vu.
          </p>
          <BackToTop />
        </Container>
      </div>
    </footer>
  );
}
