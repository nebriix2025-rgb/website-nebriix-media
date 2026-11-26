import type { Metadata } from "next";

import { site } from "@/content/site";
import { privacy } from "@/content/legal";
import { LegalPage } from "@/app/legal/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Nebriix collects from its forms, the analytics it runs cookieless, every third party that sees your data, how long it is kept and how to have it deleted.",
  alternates: { canonical: `${site.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Three forms, two cookieless analytics tools and five companies that touch your data. That is the whole of it, and it is all written out below rather than buried."
      sections={privacy}
    />
  );
}
