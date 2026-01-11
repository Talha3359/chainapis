export const metadata = {
  title: "Careers · chainapis",
};

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Careers</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        We’re building developer-first infrastructure experiences. (Marketing clone demo)
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {["Frontend Engineer", "Backend Engineer", "Developer Relations", "Product Designer"].map((r) => (
          <div key={r} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold text-white">{r}</p>
            <p className="mt-2 text-sm text-white/60">Remote · Full-time</p>
            <a className="mt-6 inline-flex text-sm font-semibold text-white" href="/contact-us">
              Apply →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
