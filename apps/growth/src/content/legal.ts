/**
 * Privacy and terms copy.
 *
 * Written from what the code actually does, not from a template. The form
 * fields below are the real ones in `src/app/actions/leads.ts`, and the
 * processor list is every third party a submission or a visit genuinely
 * touches:
 *
 *   Vercel      hosting and request logs
 *   Resend      delivers the lead email
 *   Zoho Mail   receives it at hello@nebriix.com
 *   Cloudflare  Workers AI classifies the enquiry before delivery
 *   PostHog     product analytics, cookieless mode
 *
 * The Cloudflare line matters. A lead's message text is sent to a model to be
 * classified, and most agency privacy policies omit that. If the triage
 * provider changes, this list changes with it.
 *
 * Not legal advice. A lawyer should review before this is relied on.
 */

export const legalUpdated = "26 November 2026";

export type LegalSection = { heading: string; body?: string; items?: string[] };

export const privacy: LegalSection[] = [
  {
    heading: "Who we are",
    body: "Nebriix is a marketing company working with local businesses on how they appear in search and in AI assistants. For anything in this policy, including a request to see or delete your data, write to Hello@nebriix.com and a person will answer.",
  },
  {
    heading: "What you give us",
    body: "Only what you type into a form. There are three, and these are the exact fields:",
    items: [
      "Free audit — business name, your name, email, phone, city, the service you offer, and optionally your website and Instagram handle.",
      "Contact — your name, email, message, and optionally phone and business name.",
      "AI visibility check — business name, city, email.",
      "Every form also carries a hidden field that only automated submissions fill in. If it is filled, we discard the submission.",
    ],
  },
  {
    heading: "What we collect automatically",
    body: "We use two analytics tools, both configured so they cannot identify you:",
    items: [
      "Vercel Analytics and Speed Insights — page views, referrer, approximate country, and loading performance. No cookies.",
      "PostHog — which pages a visit moves through and how far it scrolls, so we can tell which writing is useful. Run in cookieless mode: no cookies are set, nothing is stored in your browser, and identity is a short-lived server-side hash rather than a profile.",
      "Because both run cookieless, we do not show a cookie banner. There is nothing to consent to.",
      "Our hosting provider keeps ordinary server logs, including IP addresses, for security and troubleshooting.",
    ],
  },
  {
    heading: "What we do with it",
    items: [
      "Answer your enquiry and, if you asked for an audit, prepare and send it.",
      "Follow up about that enquiry. We do not add you to a marketing list from a form submission, and we do not sell or rent anything to anyone, ever.",
      "Understand which articles and pages are worth writing more of.",
    ],
  },
  {
    heading: "Who else sees it",
    body: "A short list, and each one only sees what it needs to do its job:",
    items: [
      "Vercel — hosts the site and serves every page.",
      "Resend — delivers the email containing your enquiry to us.",
      "Zoho Mail — the mailbox that receives it.",
      "Cloudflare Workers AI — when you submit a form, its content is sent to a decision model that classifies the enquiry: which service it concerns, how urgent it is, and whether it looks like spam. The model returns a category, not text, and the result is attached to the email we receive. This happens for every submission and is worth stating plainly, because it means the words you type are processed by a third-party AI service.",
      "PostHog — stores the cookieless analytics described above, on its EU infrastructure.",
      "We do not use advertising pixels, retargeting tags or a chat widget.",
    ],
  },
  {
    heading: "How long we keep it",
    body: "Enquiries live in our email, and we keep them while there is a live conversation and for up to two years afterwards so we can pick up where we left off. Analytics data is retained for one year. Ask us to delete your enquiry sooner and we will, and we will confirm when it is done.",
  },
  {
    heading: "Your rights",
    body: "Wherever you are, you can ask us what we hold about you, ask for it to be corrected, ask for it to be deleted, and tell us to stop contacting you. Email Hello@nebriix.com and we will respond within 30 days. If you are in the UK or EU, the UK GDPR and GDPR give you these rights formally, along with the right to complain to your data protection authority. We rely on your consent when you submit a form, and on legitimate interest for security logging and aggregate analytics.",
  },
  {
    heading: "Security, children and changes",
    items: [
      "The site is served over HTTPS and we keep the number of places your data sits as small as the list above.",
      "No method of transmission is perfectly secure, and we will not pretend otherwise.",
      "Our services are for businesses. The site is not directed at children and we do not knowingly collect their data.",
      "If this policy changes materially we will update the date at the top. Significant changes will be summarised here rather than quietly edited in.",
    ],
  },
];

export const terms: LegalSection[] = [
  {
    heading: "What these cover",
    body: "Your use of this website and the free audit. Paid work is governed by the separate written proposal and agreement we sign with you; where that agreement and these terms disagree, the agreement wins.",
  },
  {
    heading: "The free audit",
    items: [
      "It is free, with no obligation, and we will not invoice you for it.",
      "It is a point-in-time reading built from publicly available information about your business.",
      "AI assistants answer differently by city, by phrasing, by platform and by day. An audit is a sample of those answers on the day we ran it, not a permanent measurement.",
      "We may decline to produce one, for example if the business is outside what we work on.",
    ],
  },
  {
    heading: "What we do not promise",
    body: "No one controls Google's rankings or what an AI assistant says, and anyone who tells you otherwise is selling. We do not guarantee a position, a recommendation, a citation, a volume of enquiries or a revenue figure. What we commit to is the work described in your agreement and honest reporting of what it produced, including when it produced nothing.",
  },
  {
    heading: "Statistics and examples on this site",
    body: "Third-party figures carry a visible source link and belong to whoever published them. Sample reports and AI answers shown as illustrations are labelled as such. Our own first-party figures describe the businesses we have audited and are not a prediction of your result.",
  },
  {
    heading: "If you work with us",
    items: [
      "You give us accurate information and timely access to the accounts the work needs, such as your Google Business Profile.",
      "You confirm you are authorised to grant that access.",
      "Fees, billing and notice periods are set out in your agreement. We do not require long lock-ins; the exact notice period is written there in plain terms.",
      "You own your profiles, domains, accounts and published content, during the engagement and after it ends. We will not hold an asset hostage.",
      "We own our internal tooling, templates and methods.",
    ],
  },
  {
    heading: "Reviews and platform rules",
    body: "We will not buy, invent, incentivise or filter reviews, and we will not ask a client's customers for anything other than an honest one. This is not only ethics: it breaches Google's policies and puts your profile at risk. If you want review manipulation, we are the wrong firm.",
  },
  {
    heading: "Liability",
    body: "The website is provided as it is. To the extent the law allows, we are not liable for indirect or consequential loss arising from use of this site or the free audit, and our liability for paid work is limited by the agreement covering it. Nothing here limits liability that cannot lawfully be limited.",
  },
  {
    heading: "Governing law and contact",
    body: "These terms are governed by the laws of the United Arab Emirates, and the courts of Dubai have jurisdiction. Questions: Hello@nebriix.com.",
  },
];
