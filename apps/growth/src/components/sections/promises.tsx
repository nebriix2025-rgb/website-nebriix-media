import Link from "next/link";

import { BlurFade } from "@/components/motion/blur-fade";

/**
 * The two commitments that were only on the About page.
 *
 * They are the answer to the two objections a local business actually has
 * about an agency — "I'll be locked in" and "I'll be sold to before I see
 * anything" — so burying them two clicks deep was the wrong place for them.
 *
 * Placed directly after the audit proof, where a visitor has just read what
 * we found in 32 businesses and is deciding whether to hand over their own.
 */
const PROMISES = [
  {
    title: "We show you the math before we ask for a dollar",
    body: "The audit comes first and it is free: your ranking, your competitors, your review gap, and what the missing searches are worth. If it says you do not need us yet, that is what it will say.",
  },
  {
    title: "No long contracts",
    body: "We do not lock clients in, and the notice period is written in plain terms. An agency that needs a twelve-month commitment to keep you is telling you something about the work.",
  },
];

export function Promises() {
  return (
    <section className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {PROMISES.map((p, i) => (
            <div key={p.title} className="bg-background">
              <BlurFade delay={i * 0.08} className="h-full">
                <div className="h-full p-10 sm:p-12">
                  <h2 className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">
                    {p.title}
                  </h2>
                  <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </BlurFade>
            </div>
          ))}
        </div>

        <BlurFade delay={0.2}>
          <p className="mt-8 text-sm text-muted-foreground">
            More of the awkward questions answered on the{" "}
            <Link
              href="/faq"
              className="underline underline-offset-4 transition-colors hover:text-foreground"
            >
              FAQ
            </Link>
            .
          </p>
        </BlurFade>
      </div>
    </section>
  );
}
