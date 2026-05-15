const PANELS = [
  {
    headline: "Join a cohort",
    body: "Are you a next-gen nonprofit founder? Apply to become a TRIIBE Fellow.",
    cta: "Apply",
    href: "https://www.triibe.org/apply",
  },
  {
    headline: "Get involved",
    body: "Partner with TRIIBE to empower next-gen founders.",
    cta: "Contact us",
    href: "mailto:partnerships@triibe.org",
  },
  {
    headline: "Fund our work",
    body: "Your donation helps next-gen founders take root today to advance tomorrow.",
    cta: "Donate",
    href: "https://donate.rayzeapp.com/orgs/tIbe07j0XKkLQezHHXoz",
  },
];

export default function CTAStrip() {
  return (
    <section className="bg-[#1B3A2D] py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PANELS.map(({ headline, body, cta, href }) => (
            <div
              key={headline}
              className="flex flex-col rounded-xl border-[1.5px] border-white/25 bg-transparent p-8"
            >
              <h3 className="text-2xl font-bold text-white">{headline}</h3>
              <p className="mt-4 text-[0.9rem] text-white/75">{body}</p>
              <a
                href={href}
                className="mt-6 block w-full rounded bg-white py-3 text-center text-sm font-semibold text-[#1B3A2D] transition-colors hover:bg-white/90"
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
