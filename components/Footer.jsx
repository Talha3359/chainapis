import Link from "next/link";
import Image from "next/image";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Press Kit", href: "/press" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Partner Program", href: "/partner-program" },
      { label: "Affiliate Program", href: "/affiliate-program" },
      { label: "Service Level Agreement", href: "/service-level-agreement" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "GitHub", href: "https://github.com/" },
      { label: "Request a Feature", href: "/contact-us" },
      { label: "Testnet Faucets", href: "/faucets" },
      { label: "Status", href: "/status" },
      { label: "Free Dev Tools", href: "/free-developer-tools" },
      { label: "Example Apps", href: "/apps" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-600/30 via-fuchsia-500/15 to-transparent blur-3xl" />
        <div className="absolute -bottom-52 left-[-120px] h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Chainapis Logo"
                width={55}
                height={55}
                className="rounded-lg scale-150"
              />
            </div>
            <p className="mt-3 max-w-sm text-sm text-white/60">
              Chainapis makes blockchain development simple with a unified platform experience.
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {columns.map((c) => (
                <div key={c.title}>
                  <p className="text-xs font-semibold tracking-wide text-white/50">{c.title}</p>
                  <ul className="mt-3 space-y-2">
                    {c.links.map((l) => (
                      <li key={l.label}>
                        <Link
                          className="text-sm text-white/70 hover:text-white"
                          href={l.href}
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} chainapis.org</p>
          <p>Built for developers. Local auth + SQLite demo included.</p>
        </div>
      </div>
    </footer>
  );
}
