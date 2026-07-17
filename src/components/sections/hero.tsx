"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { siteInfo, socialLinks } from "@/data/site";
import { SocialIcon } from "@/components/ui/social-icon";
import { projects } from "@/data/projects";
import { techStack } from "@/data/tech";
import { achievements } from "@/data/site";

const stats = [
  { label: "Projects Shipped", value: `${projects.length}` },
  { label: "Technologies", value: `${techStack.length}+` },
  { label: "Competition Awards", value: `${achievements.length}` },
];

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 glow-surface" />
      <div className="pointer-events-none absolute -top-32 -left-32 -z-10 h-96 w-96 animate-blob rounded-full bg-accent/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 -z-10 h-96 w-96 animate-blob animation-delay-2000 rounded-full bg-accent-2/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-72 w-72 animate-blob animation-delay-4000 rounded-full bg-accent-3/10 blur-3xl" />
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <Container className="flex flex-col items-center gap-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-accent"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {siteInfo.availability}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl"
        >
          Hi, I&apos;m <span className="text-gradient">{siteInfo.name}</span>
          <br className="hidden sm:block" /> a {siteInfo.role}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl text-balance text-base text-muted sm:text-lg"
        >
          {siteInfo.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <ButtonLink href="/#projects">
            View Projects <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/#contact" variant="outline">
            Get In Touch
          </ButtonLink>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex items-center gap-3"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={link.label}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-foreground/80 transition-all hover:-translate-y-0.5 hover:text-accent hover:border-accent/50"
            >
              <SocialIcon icon={link.icon} className="h-4.5 w-4.5" />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 grid w-full max-w-lg grid-cols-3 gap-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl px-3 py-4">
              <div className="font-display text-2xl font-semibold text-gradient sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-wide text-muted sm:text-xs">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
