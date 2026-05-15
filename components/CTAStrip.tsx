const PANELS = [
  {
    eyebrow: "Fellowships",
    headline: "Join a cohort",
    body: "Are you a next-gen nonprofit founder? Apply to become a TRIIBE Fellow.",
    cta: "Apply",
    href: "https://www.triibe.org/apply",
  },
  {
    eyebrow: "Get involved",
    headline: "Get involved",
    body: "Partner with TRIIBE to empower next-gen founders.",
    cta: "Contact us",
    href: "mailto:partnerships@triibe.org",
  },
  {
    eyebrow: "Fund our work",
    headline: "Fund our work",
    body: "Your donation helps next-gen founders take root today to advance tomorrow.",
    cta: "Donate",
    href: "https://donate.rayzeapp.com/orgs/tIbe07j0XKkLQezHHXoz",
  },
];

export default function CTAStrip() {
  return (
    <section className="bg-[#111111] py-16">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid grid-cols-1 divide-y divide-white/[0.15] md:grid-cols-3 md:divide-x md:divide-y-0">
          {PANELS.map(({ eyebrow, headline, body, cta, href }) => (
            <div key={eyebrow} className="px-0 py-10 md:px-10 md:py-0 first:pl-0 last:pr-0">
              <p className="text-xs font-bold uppercase tracking-widest text-[#78C896]">{eyebrow}</p>
              <h3 className="mt-2 text-2xl font-bold text-white">{headline}</h3>
              <p className="mt-3 text-sm text-white/[0.65]">{body}</p>
              <a
                href={href}
                className="mt-5 inline-block rounded-full border-[1.5px] border-white bg-transparent px-5 py-2 text-sm text-white transition-colors hover:bg-white hover:text-[#111111]"
              >
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
