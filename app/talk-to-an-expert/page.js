export const metadata = {
  title: "Talk to an Expert · chainapis",
};

export default function TalkToAnExpertPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Talk to an Expert</h1>
      <p className="mt-3 text-sm text-white/65">
        Tell us what you’re building and we’ll help you validate the best approach.
      </p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <p className="text-sm text-white/70">
          This page is part of the clone demo. Hook it up to your scheduling or CRM tooling later.
        </p>
        <a href="/get-in-touch" className="mt-6 inline-flex rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black">
          Contact Sales
        </a>
      </div>
    </div>
  );
}
