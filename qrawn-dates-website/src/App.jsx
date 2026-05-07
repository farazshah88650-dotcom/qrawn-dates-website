import React from "react";
import { motion } from "framer-motion";
import { Gift, Mail, Phone, Globe2, Sparkles } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050504] text-[#f7f0dd]">
      <header className="fixed top-0 z-50 w-full border-b border-[#d4af37]/20 bg-[#050504]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-2xl tracking-wide text-[#d4af37] font-serif">
            QRAWN DATES
          </div>

          <a
            href="#contact"
            className="rounded-full border border-[#d4af37]/60 px-5 py-2 text-sm uppercase tracking-[0.2em] text-[#d4af37]"
          >
            Enquire
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(212,175,55,0.18),transparent_34%)]" />
        <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#0b4f3d]/40 px-4 py-2 text-sm tracking-[0.24em] text-[#d4af37]">
              <Sparkles size={16} /> PREMIUM GIFTING SPECIALIST
            </div>

            <h1 className="text-7xl leading-[0.95] text-[#d4af37] font-serif">
              Qrawn
              <br />
              Dates
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#f7f0dd]/76">
              Luxury dates crafted for corporate gifting and premium retail
              markets.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-[#d4af37] px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-black"
              >
                Contact Us
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[3rem] border border-[#d4af37]/25 bg-[#0c0a08] p-4 shadow-2xl">
              <img
                className="h-[560px] w-full rounded-[2.25rem] object-cover"
                src="https://images.unsplash.com/photo-1603052875230-9ebe24bc67f4?auto=format&fit=crop&w=1400&q=85"
                alt="Premium dates luxury packaging"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#064b3a] px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#d4af37]">
            Brand Vision
          </p>

          <h2 className="mt-5 text-5xl text-[#f7f0dd] font-serif">
            Modern luxury for meaningful gifting.
          </h2>

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            <div className="rounded-[2rem] border border-[#d4af37]/20 bg-black/20 p-7">
              <Gift className="mx-auto mb-6 text-[#d4af37]" size={28} />
              <h3 className="text-2xl text-[#d4af37] font-serif">
                Corporate Gifting
              </h3>
            </div>

            <div className="rounded-[2rem] border border-[#d4af37]/20 bg-black/20 p-7">
              <Globe2 className="mx-auto mb-6 text-[#d4af37]" size={28} />
              <h3 className="text-2xl text-[#d4af37] font-serif">
                Luxury Packaging
              </h3>
            </div>

            <div className="rounded-[2rem] border border-[#d4af37]/20 bg-black/20 p-7">
              <Mail className="mx-auto mb-6 text-[#d4af37]" size={28} />
              <h3 className="text-2xl text-[#d4af37] font-serif">
                Premium Presentation
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-5xl text-[#f7f0dd] font-serif">
            Contact Qrawn Dates
          </h2>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <a
              className="rounded-3xl border border-[#d4af37]/25 bg-black/20 p-6"
              href="https://qrowndates.com"
            >
              <Globe2 className="mx-auto mb-4 text-[#d4af37]" />
              <div className="text-[#f7f0dd]/80">qrowndates.com</div>
            </a>

            <a
              className="rounded-3xl border border-[#d4af37]/25 bg-black/20 p-6"
              href="mailto:Faraz@Qrowndates.com"
            >
              <Mail className="mx-auto mb-4 text-[#d4af37]" />
              <div className="text-[#f7f0dd]/80">
                Faraz@Qrowndates.com
              </div>
            </a>

            <a
              className="rounded-3xl border border-[#d4af37]/25 bg-black/20 p-6"
              href="tel:8865082948"
            >
              <Phone className="mx-auto mb-4 text-[#d4af37]" />
              <div className="text-[#f7f0dd]/80">88650 82948</div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
