import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";

import { site, services } from "@/content/site";
import { BlurFade } from "@/components/motion/blur-fade";
import { PillLink } from "@/components/ui/pill-link";
import { PreferredSource } from "@/components/layout/preferred-source";

const socials = [
  { label: "Instagram", href: site.socials.instagram },
  { label: "TikTok", href: site.socials.tiktok },
  { label: "YouTube", href: site.socials.youtube },
  { label: "LinkedIn", href: site.socials.linkedin },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface/30">

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <BlurFade>
          <p className="max-w-3xl font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">
            Find out what you are missing.
            <br />
            <span className="text-primary">Free.</span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <PillLink
              href="/free-audit"
            >
              Get Your Free Audit</PillLink>
          </div>
        </BlurFade>

        <div className="mt-20 grid gap-12 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/nebriix-logo.png"
              alt={site.name}
              width={160}
              height={68}
              className="logo-mark h-11 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.tagline}
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              {site.responseCommitment}
            </p>
          </div>

          <nav aria-label="Services" className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Services
            </h2>
            <ul className="mt-3 grid gap-x-3 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-block py-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Get in touch
            </h2>
            <ul className="mt-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail className="size-4" />
                  {site.email}
                </a>
              </li>
            </ul>

            <ul className="mt-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/*
          Sits inside the existing bottom row rather than in a wrapper of its
          own: Google renders nothing when the domain is not eligible, and a
          wrapper with its own border would leave a visible empty strip.
        */}
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <PreferredSource />
          <p>
            {new Date().getFullYear()} &copy; {site.name}. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/insights" className="py-2 transition-colors hover:text-primary">
              Insights
            </Link>
            <Link href="/free-tools" className="py-2 transition-colors hover:text-primary">
              Free Tools
            </Link>
            <Link href="/about" className="py-2 transition-colors hover:text-primary">
              About
            </Link>
            <Link href="/contact" className="py-2 transition-colors hover:text-primary">
              Contact
            </Link>
            <Link href="/privacy" className="py-2 transition-colors hover:text-primary">
              Privacy
            </Link>
            <Link href="/terms" className="py-2 transition-colors hover:text-primary">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
