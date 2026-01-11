export const metadata = {
  title: "Free Dev Tools · chainapis",
};

const tools = [
  { name: "JSON Validator and Formatter", href: "/json-validator-and-formatter" },
  { name: "Gwei Calculator", href: "/gwei-calculator" },
  { name: "Hex Converter", href: "/hex-converter" },
  { name: "Base64", href: "/base64" },
  { name: "Regex Tester", href: "/regex-tester" },
];

export default function FreeDevToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Free Developer Tools</h1>
      <p className="mt-3 max-w-3xl text-sm text-white/65">
        Handy utilities for developers. (Marketing clone demo)
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {tools.map((t) => (
          <a
            key={t.href}
            href={t.href}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
          >
            <p className="text-sm font-semibold text-white">{t.name}</p>
            <p className="mt-2 text-sm text-white/60">Open tool →</p>
          </a>
        ))}
      </div>

      <p className="mt-10 text-xs text-white/50">
        These tools are placeholders for now. You can implement each as a dedicated route later.
      </p>
    </div>
  );
}
