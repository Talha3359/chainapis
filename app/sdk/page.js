export const metadata = {
  title: "JavaScript SDK · chainapis",
};

export default function SdkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">The JavaScript SDK for Web3</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/60">
        A unified abstraction layer to access blockchains in one SDK.
      </p>
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
        <a href="/signup" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
          Get Started
        </a>
      </div>
    </div>
  );
}
