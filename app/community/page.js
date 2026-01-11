export const metadata = {
  title: "Community · chainapis",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Community</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Join the chainapis community to share feedback, get help, and follow product updates.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Support</p>
          <p className="mt-2 text-sm text-white/60">Get help with your integration.</p>
          <a className="mt-6 inline-flex text-sm font-semibold text-white" href="/docs">
            Read Docs →
          </a>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Feature requests</p>
          <p className="mt-2 text-sm text-white/60">Tell us what to build next.</p>
          <a className="mt-6 inline-flex text-sm font-semibold text-white" href="/contact-us">
            Request a feature →
          </a>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-white">Updates</p>
          <p className="mt-2 text-sm text-white/60">Track the latest platform improvements.</p>
          <a className="mt-6 inline-flex text-sm font-semibold text-white" href="/blog">
            Visit Blog →
          </a>
        </div>
      </div>
    </div>
  );
}
