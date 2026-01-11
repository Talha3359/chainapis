"use client";

import Image from "next/image";
import LogoMarquee from "@/components/LogoMarquee";
import { useLanguage } from "@/components/LanguageProvider";

export default function HomePageContent() {
    const { t } = useLanguage();

    return (
        <main>
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 opacity-70">
                    <div className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-600/40 via-fuchsia-500/25 to-cyan-400/25 blur-3xl" />
                    <div className="absolute -bottom-48 right-[-100px] h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-cyan-400/20 to-violet-600/30 blur-3xl" />
                </div>

                <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-20">
                    <div className="grid items-center gap-10 md:grid-cols-12">
                        <div className="md:col-span-7">
                            <p className="text-sm text-white/60">{t.hero.subtitle}</p>
                            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                                {t.hero.title}
                            </h1>
                            <p className="mt-4 max-w-2xl text-sm text-white/65">
                                {t.hero.description}
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="/signup"
                                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
                                >
                                    {t.hero.getStarted}
                                </a>
                                <a
                                    href="/docs"
                                    className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white"
                                >
                                    {t.hero.readDocs}
                                </a>
                            </div>

                            <div className="mt-10">
                                <div className="text-xs font-semibold tracking-wide text-white/50">{t.hero.popularChains}</div>
                                <p className="mt-2 text-sm text-white/65">
                                    Ethereum, Bitcoin, Solana, Polygon, Base, Arbitrum, BNB Smart Chain, Tron, Ripple.
                                </p>
                            </div>
                        </div>

                        <div className="md:col-span-5">
                            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                                <Image
                                    alt="chainapis platform illustration"
                                    src="/images/hero/hero-illustration.svg"
                                    width={1200}
                                    height={800}
                                    className="h-auto w-full"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 grid gap-4 md:grid-cols-2">
                        <a
                            href="/blockchain-api"
                            className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10"
                        >
                            <p className="text-sm font-semibold text-white">Blockchain Data API</p>
                            <p className="mt-2 text-sm text-white/60">
                                Read and write APIs to access blockchain data efficiently.
                            </p>
                            <p className="mt-3 text-xs text-white/50">
                                Indexed data for fast access · Standardized responses · High efficiency
                            </p>
                            <p className="mt-6 text-sm font-semibold text-white">Learn More →</p>
                        </a>

                        <a
                            href="/nodes"
                            className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10"
                        >
                            <p className="text-sm font-semibold text-white">Powerful RPC Gateway</p>
                            <p className="mt-2 text-sm text-white/60">
                                A powerful orchestration layer for your RPC traffic.
                            </p>
                            <p className="mt-3 text-xs text-white/50">
                                Sub 30ms latency · 99.99% uptime · Smart caching · Automatic failover
                            </p>
                            <p className="mt-6 text-sm font-semibold text-white">Learn More →</p>
                        </a>
                    </div>

                    <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4">
                        <LogoMarquee />
                    </div>
                </div>
            </section>

            <section className="border-b border-white/10">
                <div className="mx-auto max-w-6xl px-6 py-14">
                    <h2 className="text-3xl font-semibold tracking-tight">Powerful RPC Gateway</h2>
                    <p className="mt-3 max-w-3xl text-sm text-white/60">
                        A powerful orchestration layer for your RPC traffic.
                    </p>
                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                        <a
                            href="/notifications"
                            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
                        >
                            <p className="text-sm font-semibold text-white">BlockchainNotifications</p>
                            <p className="mt-2 text-sm text-white/60">
                                The simple way to track on-chain events for your app.
                            </p>
                            <p className="mt-3 text-xs text-white/50">
                                Easy webhook setup · Multiple retries · Built for scale
                            </p>
                            <p className="mt-6 text-sm font-semibold text-white">Learn More →</p>
                        </a>

                        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6">
                            <p className="text-sm font-semibold text-white">One Platform - All the Tools You Need</p>
                            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/70">
                                <a className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 hover:bg-black/40" href="/nodes">
                                    Blockchain RPCs
                                </a>
                                <a className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 hover:bg-black/40" href="/exchange-rates">
                                    Crypto Price API
                                </a>
                                <a className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 hover:bg-black/40" href="/gateway">
                                    BlockchainGateway
                                </a>
                                <a className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 hover:bg-black/40" href="/wallets">
                                    Wallet Operations
                                </a>
                                <a className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 hover:bg-black/40" href="/notifications">
                                    Web3 Notifications
                                </a>
                                <a className="rounded-xl border border-white/10 bg-black/30 px-3 py-2 hover:bg-black/40" href="/fee-estimation">
                                    Fee Estimation
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                            <div>
                                <h3 className="text-2xl font-semibold tracking-tight">We Make Building Web3 Apps Simple</h3>
                                <p className="mt-2 max-w-2xl text-sm text-white/60">
                                    Use the same primitives to power portfolio trackers, NFT marketplaces, games, and wallets.
                                </p>
                            </div>
                            <a href="/products" className="text-sm font-semibold text-white/80 hover:text-white">
                                View Product Suite →
                            </a>
                        </div>

                        <div className="mt-8 grid gap-4 md:grid-cols-4">
                            {[{
                                title: "Portfolio Trackers",
                                href: "/use-case/banking",
                                img: "/images/use-cases/portfolio.svg",
                            },
                            {
                                title: "NFT Marketplaces",
                                href: "/use-case/token-minter",
                                img: "/images/use-cases/nft-marketplace.svg",
                            },
                            {
                                title: "Web3 Games",
                                href: "/use-case/gaming",
                                img: "/images/use-cases/web3-games.svg",
                            },
                            {
                                title: "Crypto Wallets",
                                href: "/wallets",
                                img: "/images/use-cases/crypto-wallet.svg",
                            }].map((c) => (
                                <a
                                    key={c.title}
                                    href={c.href}
                                    className="group rounded-2xl border border-white/10 bg-black/20 p-4 transition-colors hover:bg-white/5"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/5">
                                        <Image alt={c.title} src={c.img} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
                                    </div>
                                    <p className="mt-4 text-sm font-semibold text-white">{c.title}</p>
                                    <p className="mt-1 text-sm text-white/60">Explore →</p>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-white/10">
                <div className="mx-auto max-w-6xl px-6 py-14">
                    <h2 className="text-3xl font-semibold tracking-tight">Put it to the Test! Try a Simple Call on Any Chain</h2>
                    <p className="mt-3 max-w-3xl text-sm text-white/60">
                        Get your API key for free and test how chainapis can instantly simplify development.
                    </p>
                    <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <a
                            href="/signup"
                            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
                        >
                            Get your API key for FREE
                        </a>
                        <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 text-xs text-white/70 md:max-w-xl">
                            <p className="font-mono">{`curl https://api.chainapis.org/rpc/ethereum -H "Authorization: Bearer <API_KEY>"`}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-white/10">
                <div className="mx-auto max-w-6xl px-6 py-14">
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-3xl font-semibold tracking-tight">Build Your First App!</h2>
                            <p className="mt-3 max-w-2xl text-sm text-white/60">
                                Follow our easy to use guide and utilize templates to build your first blockchain application.
                            </p>
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="/signup"
                                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
                                >
                                    Get started
                                </a>
                                <a
                                    href="/talk-to-an-expert"
                                    className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white"
                                >
                                    Talk to an Expert
                                </a>
                            </div>
                        </div>

                        <div className="w-full rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/20 to-cyan-400/10 p-6 md:max-w-md">
                            <p className="text-sm font-semibold text-white">Supported Blockchain Protocols</p>
                            <p className="mt-2 text-sm text-white/60">See supported chains and RPC references.</p>
                            <a href="/chain/ethereum" className="mt-6 inline-flex text-sm font-semibold text-white">
                                See More →
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-white/10">
                <div className="mx-auto max-w-6xl px-6 py-14">
                    <h2 className="text-3xl font-semibold tracking-tight">100+ Supported Blockchain Protocols</h2>
                    <div className="mt-8 grid gap-6 md:grid-cols-12">
                        <div className="md:col-span-7">
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {[
                                    "Ethereum",
                                    "Bitcoin",
                                    "Solana",
                                    "Polygon",
                                    "Base",
                                    "BNB Smart Chain",
                                    "Arbitrum One",
                                    "Tron",
                                    "Ripple",
                                ].map((c) => (
                                    <a
                                        key={c}
                                        href="/chain/ethereum"
                                        className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
                                    >
                                        {c}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="md:col-span-5">
                            <div className="grid grid-cols-3 gap-3">
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <p className="text-2xl font-semibold">150M+</p>
                                    <p className="mt-1 text-xs text-white/60">End Users</p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <p className="text-2xl font-semibold">170K+</p>
                                    <p className="mt-1 text-xs text-white/60">Developers</p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <p className="text-2xl font-semibold">$35B+</p>
                                    <p className="mt-1 text-xs text-white/60">In Volume</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-b border-white/10">
                <div className="mx-auto max-w-6xl px-6 py-14">
                    <h2 className="text-3xl font-semibold tracking-tight">Access the chainapis Platform</h2>
                    <p className="mt-3 max-w-3xl text-sm text-white/60">
                        Chainapis gives you a powerful Dashboard to track and manage your app.
                    </p>
                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                        <a
                            href="/signup"
                            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10"
                        >
                            <p className="text-sm font-semibold text-white">Sign Up</p>
                            <p className="mt-2 text-sm text-white/60">Create an account and get started.</p>
                        </a>
                        <a
                            href="/dashboard"
                            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10"
                        >
                            <p className="text-sm font-semibold text-white">Overview</p>
                            <p className="mt-2 text-sm text-white/60">Open your dashboard.</p>
                        </a>
                    </div>
                </div>
            </section>

            <section>
                <div className="mx-auto max-w-6xl px-6 py-14">
                    <div className="flex items-center justify-between gap-4">
                        <h2 className="text-3xl font-semibold tracking-tight">The Latest Blockchain Insights</h2>
                        <a href="/blog" className="text-sm font-semibold text-white/80 hover:text-white">
                            Discover More
                        </a>
                    </div>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {[
                            {
                                title: "Chainapis Delivers Faster Throughput After Migrating Infrastructure",
                                href: "/blog/throughput-migration",
                            },
                            {
                                title: "Notification Upgrades: Year to Date",
                                href: "/blog/notification-upgrades",
                            },
                            {
                                title: "Ethereum Pectra: What You Need to Know",
                                href: "/blog/ethereum-pectra",
                            },
                        ].map((p) => (
                            <a
                                key={p.href}
                                href={p.href}
                                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
                            >
                                <p className="text-sm font-semibold text-white">{p.title}</p>
                                <p className="mt-3 text-sm text-white/60">Learn more →</p>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
