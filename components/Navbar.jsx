"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";

const LANGUAGES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "ko", label: "한국어", flag: "🇰🇷" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "tr", label: "Türkçe", flag: "🇹🇷" },
  { code: "nl", label: "Nederlands", flag: "🇳🇱" },
  { code: "pl", label: "Polski", flag: "🇵🇱" },
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
  { code: "th", label: "ไทย", flag: "🇹🇭" },
  { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩" },
  { code: "sv", label: "Svenska", flag: "🇸🇪" },
  { code: "el", label: "Ελληνικά", flag: "🇬🇷" },
];

const products = [
  { label: "RPC Nodes", href: "/nodes", desc: "Access 100+ blockchain nodes directly" },
  { label: "JavaScript SDK", href: "/sdk", desc: "A powerful abstraction layer for building apps fast" },
  { label: "Exchange Rates", href: "/exchange-rates", desc: "Handle and convert crypto to fiat payments" },
  { label: "Blockchain API", href: "/blockchain-api", desc: "A reliable API that will easily scale your app" },
  { label: "Notifications", href: "/notifications", desc: "Real-time blockchain event tracking" },
  { label: "MetaMask Integration", href: "/metamask-integration", desc: "Integrate MetaMask into your application" },
  { label: "Fee Estimation", href: "/fee-estimation", desc: "Compare, estimate and display fees instantly" },
  { label: "Data Backfill", href: "/data-backfill", desc: "Instantly backfill blockchain data for 100+ chains" },
];

const useCases = [
  { label: "NFTs", href: "/nfts", desc: "Mint, deploy, burn and transfer with one tool" },
  { label: "Wallets", href: "/wallets", desc: "Easily manage keys, balances, transactions" },
  { label: "Gaming", href: "/use-case/gaming", desc: "Instantly add blockchain gaming functionality" },
  {
    label: "Compliance",
    href: "/use-case/compliance-and-accounting",
    desc: "Get the tools to handle taxation, accounting and more",
  },
];

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-sm text-white/70 transition-colors hover:text-white"
    >
      {children}
    </Link>
  );
}

function MenuPanel({ title, items }) {
  return (
    <div className="w-full">
      <p className="text-xs font-semibold tracking-wide text-white/50">{title}</p>
      <div className="mt-3 grid gap-2">
        {items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition-colors hover:bg-white/10"
          >
            <p className="text-sm font-medium text-white">{it.label}</p>
            {it.desc ? <p className="mt-0.5 text-xs text-white/60">{it.desc}</p> : null}
          </Link>
        ))}
      </div>
    </div>
  );
}

function AdminIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 3l7 4v6c0 5-3 8-7 9-4-1-7-4-7-9V7l7-4z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 12.5l1.7 1.7 3.8-4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const { language, switchLanguage, t } = useLanguage();

  const dropdownContent = useMemo(() => {
    if (dropdown === "products") return <MenuPanel title={t.navbar.products} items={products} />;
    if (dropdown === "use-cases") return <MenuPanel title={t.navbar.useCases} items={useCases} />;
    return null;
  }, [dropdown, t]);

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Chainapis Logo"
            width={55}
            height={55}
            className="rounded-lg scale-150"
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            onClick={() => setDropdown((d) => (d === "products" ? null : "products"))}
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            {t.navbar.products}
          </button>
          <NavLink href="/chain/ethereum">{t.navbar.chains}</NavLink>
          <button
            type="button"
            onClick={() => setDropdown((d) => (d === "use-cases" ? null : "use-cases"))}
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            {t.navbar.useCases}
          </button>
          <NavLink href="/pricing">{t.navbar.pricing}</NavLink>
          <NavLink href="/docs">{t.navbar.docs}</NavLink>
          <NavLink href="/community">{t.navbar.community}</NavLink>
          <NavLink href="/blog">{t.navbar.blog}</NavLink>
          <NavLink href="/faucets">{t.navbar.faucets}</NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="relative">
            <button
              onClick={() => setDropdown((d) => (d === "lang" ? null : "lang"))}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10"
            >
              <span>{currentLang.flag}</span>
              <span className="uppercase">{currentLang.code}</span>
            </button>
            <AnimatePresence>
              {dropdown === "lang" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-white/10 bg-black/90 p-2 backdrop-blur-xl max-h-80 overflow-y-auto"
                >
                  <div className="grid gap-1">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          switchLanguage(lang.code);
                          setDropdown(null);
                        }}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${language === lang.code ? "bg-white/20 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                          }`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink href="/get-in-touch">{t.navbar.contactSales}</NavLink>
          <Link
            href="/admin/login"
            aria-label={t.navbar.adminPortal}
            title={t.navbar.adminPortal}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/0 text-white/80 hover:bg-white/5 hover:text-white"
          >
            <AdminIcon className="h-5 w-5" />
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black"
          >
            {t.navbar.signUp}
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-white/15 bg-white/0 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5"
          >
            {t.navbar.login}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setDropdown(null);
          }}
          className="md:hidden rounded-xl border border-white/15 px-3 py-2 text-sm text-white"
        >
          Menu
        </button>
      </div>

      <AnimatePresence>
        {(dropdown === "products" || dropdown === "use-cases") && !open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="hidden md:block"
          >
            <div className="mx-auto max-w-6xl px-6 pb-6">
              <div className="rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur-xl">
                {dropdownContent}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10"
          >
            <div className="px-6 py-4 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-white/50">{t.navbar.products}</p>
                {products.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    onClick={() => setOpen(false)}
                    className="block text-sm text-white/75 hover:text-white"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-semibold text-white/50">{t.navbar.useCases}</p>
                {useCases.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    onClick={() => setOpen(false)}
                    className="block text-sm text-white/75 hover:text-white"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        switchLanguage(lang.code);
                        setOpen(false);
                      }}
                      className={`flex items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm ${language === lang.code ? "bg-white/20 text-white" : "text-white/70"
                        }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.code.toUpperCase()}</span>
                    </button>
                  ))}
                </div>

                <Link
                  href="/get-in-touch"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white text-center"
                >
                  {t.navbar.contactSales}
                </Link>
                <Link
                  href="/admin/login"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white text-center"
                >
                  {t.navbar.adminPortal}
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black text-center"
                >
                  {t.navbar.signUp}
                </Link>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white text-center"
                >
                  {t.navbar.login}
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
