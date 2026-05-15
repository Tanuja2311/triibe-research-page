const LINK_COLS = [
  {
    header: "For applicants",
    links: [
      { label: "Apply Now",           href: "https://www.triibe.org/apply" },
      { label: "Fellowship Details",  href: "https://www.triibe.org/fellowship" },
      { label: "FAQ",                 href: "https://www.triibe.org/fellowship#faqFellowship" },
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
    <footer className="bg-[#111111] px-8 pb-8 pt-16">
      <div className="mx-auto max-w-7xl">
        {/* Top: wordmark + link columns */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left */}
          <div>
            <p className="text-[2.5rem] font-bold leading-none text-white">TRIIBE</p>
            <p className="mt-3 max-w-xs text-sm text-white/50">
              Building a world that prioritizes a return on impact, not income.
            </p>
          </div>

          {/* Right: 3 link columns */}
          <div className="grid grid-cols-3 gap-8">
            {LINK_COLS.map(({ header, links }) => (
              <div key={header}>
                <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-white/[0.35]">{header}</p>
                {links.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="mb-2 block text-sm text-white/[0.65] transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/[0.35]">© 2026 TRIIBE 501(c)(3). All rights reserved.</p>
          <div className="flex gap-5">
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-xs text-white/50 transition-colors hover:text-white"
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
