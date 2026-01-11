export const metadata = {
  title: "Contact Us · chainapis",
};

export default function ContactUsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Contact Us</h1>
      <p className="mt-3 text-sm text-white/65">Tell us about your project and what you need.</p>

      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="grid gap-3">
          <input className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-white/25" placeholder="Name" />
          <input className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-white/25" placeholder="Email" />
          <textarea className="min-h-[120px] w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-white/25" placeholder="Message" />
          <button className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black" type="button">
            Send
          </button>
        </div>
        <p className="mt-4 text-xs text-white/50">Demo form only. No external requests are made.</p>
      </div>
    </div>
  );
}
