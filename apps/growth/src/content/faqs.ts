/**
 * Site-wide FAQ.
 *
 * Deliberately not a summary of the service-page Q&As — those answer "what is
 * this service". These answer the questions someone asks before they are
 * willing to speak to us: how long, what does it cost me to find out, what
 * happens to my data, and what will you not promise.
 *
 * Answer-first, two or three sentences, each standing alone so an answer
 * engine can quote one without the surrounding page. Emitted as FAQPage
 * schema on /faq.
 *
 * Rule for this file: if an answer would need a client result to be true, it
 * does not go in until there is a client result. Nothing here claims an
 * outcome we have not produced.
 */

export type Faq = { q: string; a: string };
export type FaqGroup = { heading: string; faqs: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    heading: "Before you talk to us",
    faqs: [
      {
        q: "What does the free audit actually include?",
        a: "Where you rank on Google for your main service terms, your review count against your top three competitors, a website assessment covering mobile, speed and lead capture, a social media read, an AI visibility check across the major assistants, and the estimated monthly search volume for your service in your city. It arrives within 24 hours and there is no obligation attached to it.",
      },
      {
        q: "Is the free audit really free, and what is the catch?",
        a: "It is free and there is no invoice at the end. The honest catch is that it is also how we qualify: it tells us whether we can genuinely help you, and roughly a third of the businesses we audit do not need us yet. If that is you, we will say so.",
      },
      {
        q: "What happens after I get the audit?",
        a: "We send the report and tell you the two or three things that would move the number most, in order. If you want to do them yourself, the report is written so you can. If you want us to, we propose a scope and a price for that specific work. There is no sequence of follow-up emails.",
      },
      {
        q: "How much does it cost?",
        a: "It depends on what the audit finds, and we would rather quote something real than publish a number that turns out to be wrong for you. A business needing listing corrections and a review system is a different engagement to one needing a site rebuilt. Ask for the audit and the proposal comes with it.",
      },
      {
        q: "Do I have to sign a long contract?",
        a: "No. We do not lock clients in, and the notice period is written in plain terms in your agreement. If the work is not producing anything, you should be able to stop paying for it, and an agency that needs a twelve-month contract to keep clients is telling you something.",
      },
    ],
  },
  {
    heading: "How this works",
    faqs: [
      {
        q: "How long before I see results?",
        a: "Listing and profile corrections can show within weeks because they are the fastest-propagating signal. Reviews and earned citations typically take two to three months to change what an assistant says, and competitive categories take longer. Anyone promising AI recommendations in 30 days is describing something they cannot control.",
      },
      {
        q: "How do you measure whether AI recommends my business?",
        a: "We define a prompt set — the real questions your customers would ask — and run every one across ChatGPT, Gemini, Perplexity and Google AI Mode on a fixed monthly schedule. We record whether you are named, your position in the answer, which businesses appear instead, and which sources each answer cites. The output is a share-of-voice percentage, tracked over time rather than checked once.",
      },
      {
        q: "Can you guarantee I will be recommended by ChatGPT or rank on Google?",
        a: "No, and neither can anyone else. Nobody outside Google and OpenAI controls what those systems say, and the selection criteria change without notice. What we commit to is the work in your agreement and honest reporting of what it produced, including the months where it produced nothing.",
      },
      {
        q: "Is this just SEO with a new name?",
        a: "It overlaps, but the evidence differs. Research in 2026 found only about a 45% overlap between the businesses in Google's map pack and the businesses AI assistants recommend, so more than half of map-pack winners are absent from AI answers. Assistants weight review substance and third-party mentions far more heavily than Google's local ranking does.",
      },
      {
        q: "Do you work with businesses outside Dubai?",
        a: "Yes. The work is delivered remotely and the method does not change by city — we have audited businesses across 10+ US cities and 4 international markets. What changes is the competitor set and the local sources an assistant trusts, which is part of what the audit establishes.",
      },
    ],
  },
  {
    heading: "Working with us",
    faqs: [
      {
        q: "Who actually does the work?",
        a: "A small team using AI-assisted workflows. The research, monitoring and repetitive production are automated; strategy, judgement and anything a client reads is done by a person. We would rather say that plainly than imply a department that does not exist.",
      },
      {
        q: "Will you buy or incentivise reviews for me?",
        a: "No. It breaches Google's policies, it puts your profile at risk of removal, and assistants are increasingly good at discounting review patterns that look manufactured. We build the systems that ask real customers at the right moment, which is slower and does not get your listing suspended.",
      },
      {
        q: "Who owns the accounts and content if we stop working together?",
        a: "You do — your profiles, domains, accounts and published content, during the engagement and after it. We keep our internal tooling and templates. We will not hold an asset hostage to keep a client.",
      },
      {
        q: "What happens to the information I put in your forms?",
        a: "It is emailed to us, and its text is also sent to a decision model that classifies the enquiry so it reaches the right person quickly. We do not sell or rent it, and we do not add you to a marketing list from a form submission. The privacy policy names every company that touches it.",
      },
    ],
  },
];

export const allFaqs: Faq[] = faqGroups.flatMap((g) => g.faqs);
