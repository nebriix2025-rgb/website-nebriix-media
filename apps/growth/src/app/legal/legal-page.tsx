import { BlurFade } from "@/components/motion/blur-fade";
import type { LegalSection } from "@/content/legal";
import { legalUpdated } from "@/content/legal";

/**
 * Shared layout for the privacy policy and the terms. Deliberately plain:
 * these pages exist to be read and checked, not animated at.
 */
export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="px-5 pb-24 pt-40 sm:px-8 sm:pb-32 sm:pt-48">
      <div className="mx-auto max-w-3xl">
        <BlurFade>
          <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
            {intro}
          </p>
          <p className="mt-4 text-sm text-muted-foreground/70">
            Last updated {legalUpdated}. This is a plain-English summary of how
            we actually operate, not legal advice.
          </p>
        </BlurFade>

        <div className="mt-16 space-y-12">
          {sections.map((s) => (
            <BlurFade key={s.heading}>
              <section>
                <h2 className="font-display text-2xl leading-snug tracking-tight">
                  {s.heading}
                </h2>
                {s.body && (
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                )}
                {s.items && (
                  <ul className="mt-4 space-y-3">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2.5 size-1 shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
