"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { siteInfo } from "@/data/site";

const contactMethods = [
  { icon: Mail, label: "Email", value: siteInfo.email, href: `mailto:${siteInfo.email}` },
  { icon: Phone, label: "Phone", value: siteInfo.phone, href: `tel:${siteInfo.phone}` },
  { icon: MapPin, label: "Location", value: siteInfo.location, href: null },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${siteInfo.email}?subject=${subject}&body=${body}`;
  }

  return (
    <Section id="contact">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Reach out directly or send a message — it opens right in your email client, addressed to me."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <Reveal className="flex flex-col gap-4 lg:col-span-2" y={16}>
            {contactMethods.map((method) => (
              <Card key={method.label} className="flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <method.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-muted">{method.label}</p>
                  {method.href ? (
                    <a href={method.href} className="truncate text-sm font-medium transition-colors hover:text-accent">
                      {method.value}
                    </a>
                  ) : (
                    <p className="truncate text-sm font-medium">{method.value}</p>
                  )}
                </div>
              </Card>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3" y={16}>
            <Card className="p-7">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium text-foreground/80">Name</span>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium text-foreground/80">Email</span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="rounded-xl border border-border bg-transparent px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-foreground/80">Message</span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="resize-none rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                    placeholder="Tell me about the opportunity or project..."
                  />
                </label>
                <Button type="submit" className="self-start">
                  Send Message <Send className="h-4 w-4" />
                </Button>
              </form>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
