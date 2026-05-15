const LINK_COLS = [
  {
    header: "For applicants",
    links: [
      { label: "Apply Now",          href: "https://www.triibe.org/apply" },
      { label: "Fellowship Details", href: "https://www.triibe.org/fellowship" },
      { label: "FAQ",                href: "https://www.triibe.org/fellowship#faqFellowship" },
    ],
  },
  {
    header: "About",
    links: [
      { label: "Team",    href: "https://www.triibe.org/about" },
      { label: "Fellows", href: "https://www.triibe.org/cohort" },
    ],
  },
  {
    header: "Partner",
    links: [
      { label: "Donate",  href: "https://donate.rayzeapp.com/orgs/tIbe07j0XKkLQezHHXoz" },
      { label: "Contact", href: "mailto:partnerships@triibe.org" },
    ],
  },
];

const SOCIALS = [
  { label: "Email",     href: "mailto:partnerships@triibe.org" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/company/thetriibe/" },
  { label: "YouTube",   href: "https://www.youtube.com/@TRIIBEorg" },
  { label: "Instagram", href: "https://www.instagram.com/triibe__talk" },
  { label: "TikTok",    href: "https://www.tiktok.com/@triibetalk" },
];

export default function Footer() {
  return (
    <footer className="bg-white pb-8 pt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Top: wordmark + link columns */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left */}
          <div>
            <p className="text-2xl font-bold text-[#111111]">TRIIBE</p>
            <p className="mt-3 max-w-xs text-sm text-[#555555]">
              Building a world that prioritizes a return on impact, not income.
            </p>
          </div>

          {/* Right: 4 link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {LINK_COLS.map(({ header, links }) => (
              <div key={header}>
                <p className="mb-3 text-[0.9rem] font-semibold text-[#111111]">{header}</p>
                {links.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="mb-2 block text-sm text-[#555555] transition-colors hover:text-[#111111]"
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}

            {/* Transparency column */}
            <div>
              <p className="mb-3 text-[0.9rem] font-semibold text-[#111111]">Transparency</p>
              <img
                src="https://www.triibe.org/images/candid.svg"
                alt="Candid Platinum Transparency 2026"
                width={80}
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5E5E5] pt-6 sm:flex-row sm:items-center">
          <p className="text-[0.8rem] text-[#888888]">© 2026 TRIIBE 501(c)(3). All rights reserved.</p>
          <div className="flex gap-5">
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-[#111111] transition-colors hover:text-[#1B3A2D]"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
