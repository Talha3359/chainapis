"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const logos = [
  { src: "/images/chains/ethereum.svg", alt: "Ethereum" },
  { src: "/images/chains/bitcoin.svg", alt: "Bitcoin" },
  { src: "/images/chains/solana.svg", alt: "Solana" },
  { src: "/images/chains/polygon.svg", alt: "Polygon" },
  { src: "/images/chains/arbitrum.svg", alt: "Arbitrum" },
  { src: "/images/chains/base.svg", alt: "Base" },
  { src: "/images/chains/bsc.svg", alt: "BNB Smart Chain" },
  { src: "/images/chains/tron.svg", alt: "Tron" },
  { src: "/images/chains/ripple.svg", alt: "Ripple" },
];

export default function LogoMarquee() {
  const items = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black/60 to-transparent" />

      <motion.div
        className="flex items-center gap-8 px-6 py-4"
        animate={{ x: [0, -520] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        {items.map((l, idx) => (
          <div key={`${l.alt}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
            <div className="relative h-7 w-7">
              <Image src={l.src} alt={l.alt} fill sizes="28px" />
            </div>
            <span className="text-sm text-white/70">{l.alt}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
