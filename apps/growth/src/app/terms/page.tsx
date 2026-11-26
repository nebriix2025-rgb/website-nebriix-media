import type { Metadata } from "next";

import { site } from "@/content/site";
import { terms } from "@/content/legal";
import { LegalPage } from "@/app/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "What the free audit is and is not, what Nebriix does not promise, who owns what, and the governing law.",
  alternates: { canonical: `${site.url}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="Mostly a list of things we will not claim. Nobody controls what an AI assistant says, so the useful part of a terms page is where it is honest about the limits."
      sections={terms}
    />
  );
}
