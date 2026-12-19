import { motion } from 'framer-motion';
import { ArrowUpRight, Gauge } from 'lucide-react';
import { TORQUE_ARTICLES } from '../data/portfolio';

interface TorqueTalkTeaserProps {
  onOpenTorqueTalk: () => void;
}

export function TorqueTalkSection({ onOpenTorqueTalk }: TorqueTalkTeaserProps) {
  return (
    <section
      id="torquetalk"
      className="relative z-10 py-16 md:py-20 border-b"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="tick-frame border p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          style={{ borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-card)' }}
        >
          <div className="lg:col-span-6">
            <p
              className="font-tech text-xs uppercase tracking-[0.2em] mb-3 inline-flex items-center gap-2"
              style={{ color: 'var(--accent)' }}
            >
              <Gauge className="h-3.5 w-3.5" />
              Separate Journal · {TORQUE_ARTICLES.length} Essays
            </p>
            <h2 className="font-sans text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.04]">
              Read{' '}
              <span className="font-editorial italic font-normal" style={{ color: 'var(--accent)' }}>
                TorqueTalk
              </span>{' '}
              — deep dives on cars &amp; chassis.
            </h2>
            <p className="mt-3 text-sm md:text-base leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
              My dedicated automotive editorial covering Indian car market shifts, monocoque vs.
              ladder-frame engineering, and OEM strategy.
            </p>

            <button
              onClick={onOpenTorqueTalk}
              className="mt-7 group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-[0.98]"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <span>Open TorqueTalk</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* 4-frame editorial preview collage */}
          <button
            onClick={onOpenTorqueTalk}
            aria-label="Open TorqueTalk automotive journal"
            className="lg:col-span-6 grid grid-cols-2 gap-2.5 group text-left"
          >
            {TORQUE_ARTICLES.map((a) => (
              <div
                key={a.id}
                className="relative aspect-[16/10] overflow-hidden border bg-[#111113]"
                style={{ borderColor: 'var(--line)' }}
              >
                <img
                  src={a.image}
                  alt={a.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute bottom-2 left-2 font-tech text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 rounded bg-black/75 text-[#f2efe9] border border-white/15">
                  {a.category}
                </span>
              </div>
            ))}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
