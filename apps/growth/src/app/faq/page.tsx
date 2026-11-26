import type { Metadata } from "next";

import { site } from "@/content/site";
import { allFaqs, faqGroups } from "@/content/faqs";
import { PageHeader } from "@/components/layout/page-header";
import { BlurFade } from "@/components/motion/blur-fade";
import { PillLink } from "@/components/ui/pill-link";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "What the free audit includes, how long results take, how we measure whether AI recommends you, what we will not guarantee, and who owns what.",
  alternates: { canonical: `${site.url}/faq` },
};

/** One FAQPage covering every question, so an assistant can quote any of them. */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHeader
        title="Questions"
        description="The ones worth asking before you speak to anyone in this industry, including us."
        image="/photos/contact.jpg"
      />

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-3xl">
          {faqGroups.map((group) => (
            <div key={group.heading} className="mt-20 first:mt-0">
              <BlurFade>
                <h2 className="font-display text-3xl leading-tight tracking-tight">
                  {group.heading}
                </h2>
              </BlurFade>

              <dl className="mt-10 space-y-10">
                {group.faqs.map((f) => (
                  <BlurFade key={f.q}>
                    <div className="border-t border-border pt-8">
                      <dt className="font-display text-xl leading-snug">
                        {f.q}
                      </dt>
                      <dd className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                        {f.a}
                      </dd>
                    </div>
                  </BlurFade>
                ))}
              </dl>
            </div>
          ))}

          <BlurFade>
            <div className="mt-20 flex flex-wrap items-center justify-between gap-8 rounded-2xl border border-primary/25 bg-primary/5 p-10 sm:p-14">
              <p className="max-w-md font-display text-2xl leading-snug tracking-tight">
                Not answered here? Ask us directly — a person replies.
              </p>
              <PillLink href="/contact">Get in touch</PillLink>
            </div>
          </BlurFade>
        </div>
      </section>
    </>
  );
}
