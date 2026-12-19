import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileDown, Sparkles } from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '../data/portfolio';

export function Hero() {
  const jumpProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex flex-col justify-between pt-24 md:pt-28 overflow-x-clip"
    >
      {/* Main Hero Grid */}
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 flex-1 flex flex-col justify-center py-10 md:py-16">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-5 mb-8 md:mb-12"
          style={{ borderColor: 'var(--line)' }}
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </span>
            <span
              className="font-tech text-[11px] uppercase tracking-[0.18em]"
              style={{ color: 'var(--ink-dim)' }}
            >
              Open for Frontend &amp; Full-Stack Roles
            </span>
          </div>

          <div
            className="flex items-center gap-4 font-tech text-[11px] uppercase tracking-[0.18em]"
            style={{ color: 'var(--ink-faint)' }}
          >
            <span>Index 01 / 05</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Giant Headline */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-tech text-xs md:text-[13px] uppercase tracking-[0.2em] mb-5 flex items-center gap-2"
              style={{ color: 'var(--accent)' }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {PROFILE.fullName}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans font-semibold tracking-[-0.04em] leading-[0.94] text-[clamp(2.9rem,8vw,7.2rem)] text-balance"
            >
              Crafting{' '}
              <span
                className="font-editorial italic font-normal tracking-[-0.01em]"
                style={{ color: 'var(--accent)' }}
              >
                interfaces
              </span>{' '}
              that move like{' '}
              <span className="font-editorial italic font-normal tracking-[-0.01em]">
                precision
              </span>{' '}
              machines.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base md:text-lg leading-relaxed"
              style={{ color: 'var(--ink-dim)' }}
            >
              Computer Engineering graduate &amp; former intern at{' '}
              <span style={{ color: 'var(--ink)' }}>JP IT Staffing</span>, blending{' '}
              <span style={{ color: 'var(--ink)' }}>motion-driven frontend craft</span> with{' '}
              <span style={{ color: 'var(--ink)' }}>full-stack automation &amp; APIs</span>.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={jumpProjects}
                className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2.5 rounded-full border px-6 py-3.5 text-sm font-medium tracking-wide transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 font-tech text-xs uppercase tracking-[0.14em] transition-colors hover:text-[var(--accent)]"
                style={{ color: 'var(--ink-dim)' }}
              >
                <span>GitHub (25 Repos)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Right: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <div
              className="tick-frame group relative w-full max-w-[340px] border p-3"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
            >
              <div
                className="flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.18em] mb-2.5"
                style={{ color: 'var(--ink-faint)' }}
              >
                <span>FIG. 01 — PORTRAIT</span>
                <span style={{ color: 'var(--accent)' }}>REC ●</span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.fullName}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(11,11,12,0.84), rgba(11,11,12,0))',
                  }}
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-[#f2efe9]">
                  <div>
                    <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#f2efe9]/75">
                      Mumbai, India
                    </p>
                    <p className="font-editorial italic text-xl leading-none mt-0.5">
                      Frontend &amp; Full-Stack
                    </p>
                  </div>
                  <span className="font-tech text-[10px] border border-white/25 rounded px-1.5 py-0.5">
                    2026
                  </span>
                </div>
              </div>

              <div
                className="mt-3 grid grid-cols-3 gap-2 border-t pt-3"
                style={{ borderColor: 'var(--line)' }}
              >
                <div>
                  <p className="font-tech text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-faint)' }}>
                    CURATED
                  </p>
                  <p className="font-sans text-base font-semibold">06</p>
                </div>
                <div>
                  <p className="font-tech text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-faint)' }}>
                    LIVE
                  </p>
                  <p className="font-sans text-base font-semibold">04</p>
                </div>
                <div>
                  <p className="font-tech text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-faint)' }}>
                    CGPA
                  </p>
                  <p className="font-sans text-base font-semibold">7.0</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Ticker Marquee */}
      <div
        className="w-full border-y py-4 overflow-hidden select-none"
        style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
      >
        <div className="marquee-track flex items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div
              key={`${item}-${i}`}
              className="flex items-center gap-10 font-tech text-[11px] md:text-xs uppercase tracking-[0.22em]"
              style={{ color: 'var(--ink-dim)' }}
            >
              <span>{item}</span>
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
