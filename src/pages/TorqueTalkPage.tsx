import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  X,
} from 'lucide-react';
import { PROFILE, TORQUE_ARTICLES, TorqueArticle } from '../data/portfolio';

interface TorqueTalkPageProps {
  onBack: () => void;
  initialArticle?: TorqueArticle | null;
  onClearInitialArticle?: () => void;
}

const CATS: { id: 'all' | TorqueArticle['category']; label: string }[] = [
  { id: 'all', label: 'All Essays' },
  { id: 'market', label: 'Market' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'strategy', label: 'Strategy' },
];

export function TorqueTalkPage({
  onBack,
  initialArticle,
  onClearInitialArticle,
}: TorqueTalkPageProps) {
  const [cat, setCat] = useState<'all' | TorqueArticle['category']>('all');
  const [active, setActive] = useState<TorqueArticle | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const drawerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (initialArticle) {
      setActive(initialArticle);
      onClearInitialArticle?.();
    }
  }, [initialArticle, onClearInitialArticle]);

  useEffect(() => {
    setReadProgress(0);
    if (drawerRef.current) drawerRef.current.scrollTop = 0;
  }, [active?.id]);

  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
      const idx = TORQUE_ARTICLES.findIndex((a) => a.id === active.id);
      if (e.key === 'ArrowRight') setActive(TORQUE_ARTICLES[(idx + 1) % TORQUE_ARTICLES.length]);
      if (e.key === 'ArrowLeft')
        setActive(TORQUE_ARTICLES[(idx - 1 + TORQUE_ARTICLES.length) % TORQUE_ARTICLES.length]);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  const handleDrawerScroll = () => {
    const el = drawerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setReadProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
  };

  const items = cat === 'all' ? TORQUE_ARTICLES : TORQUE_ARTICLES.filter((a) => a.category === cat);
  const currentIdx = active ? TORQUE_ARTICLES.findIndex((a) => a.id === active.id) : -1;
  const prevArticle =
    currentIdx >= 0
      ? TORQUE_ARTICLES[(currentIdx - 1 + TORQUE_ARTICLES.length) % TORQUE_ARTICLES.length]
      : null;
  const nextArticle =
    currentIdx >= 0 ? TORQUE_ARTICLES[(currentIdx + 1) % TORQUE_ARTICLES.length] : null;

  return (
    <div className="relative z-10 min-h-screen pt-24 md:pt-28 pb-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Back Breadcrumb */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-[0.16em] mb-10 transition-colors hover:text-[var(--accent)]"
          style={{ color: 'var(--ink-dim)' }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </button>

        {/* Editorial Masthead */}
        <div
          className="border-y py-10 md:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          style={{ borderColor: 'var(--line-strong)' }}
        >
          <div>
            <p
              className="font-tech text-xs uppercase tracking-[0.22em] mb-4 inline-flex items-center gap-2.5"
              style={{ color: 'var(--accent)' }}
            >
              <svg width="20" height="16" viewBox="0 0 24 18" fill="none" aria-hidden>
                <path
                  d="M3 15a9 9 0 1 1 18 0"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  opacity="0.35"
                />
                <path
                  d="M17.5 7.2A9 9 0 0 1 21 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="12"
                  y1="15"
                  x2="12"
                  y2="7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="needle-sweep"
                />
                <circle cx="12" cy="15" r="1.8" fill="currentColor" />
              </svg>
              TorqueTalk · Research &amp; Engineering Journal by {PROFILE.name}
            </p>
            <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.04em] leading-[0.95]">
              Torque
              <span className="font-editorial italic font-normal" style={{ color: 'var(--accent)' }}>
                Talk
              </span>
              <span style={{ color: 'var(--accent)' }}>.</span>
            </h1>
            <p
              className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed"
              style={{ color: 'var(--ink-dim)' }}
            >
              Data-backed long-form essays analyzing Indian automotive market structure, chassis
              physics, regulatory cost math, and OEM strategy — with cited sources and charts.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-full border p-1 self-start lg:self-auto"
            style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
          >
            {CATS.map((c) => {
              const selected = cat === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setCat(c.id)}
                  className="px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors"
                  style={{
                    backgroundColor: selected ? 'var(--accent)' : 'transparent',
                    color: selected ? 'var(--accent-ink)' : 'var(--ink-dim)',
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Index Count */}
        <div
          className="flex items-center justify-between py-6 font-tech text-[11px] uppercase tracking-[0.18em]"
          style={{ color: 'var(--ink-faint)' }}
        >
          <span>
            Showing {items.length} Deep-Dive {items.length === 1 ? 'Essay' : 'Essays'}
          </span>
          <span>Issue 01 · Mumbai Edition · ~30 min total read</span>
        </div>

        {/* Featured Lead Essay + Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.05, 0.18), ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActive(article);
                }
              }}
              className={`group border overflow-hidden cursor-pointer transition-colors hover:border-[var(--accent)] ${
                idx === 0 && cat === 'all' ? 'md:col-span-2 grid md:grid-cols-12' : 'flex flex-col'
              }`}
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-card)' }}
            >
              <div
                className={`relative overflow-hidden bg-[#141417] ${
                  idx === 0 && cat === 'all'
                    ? 'md:col-span-6 aspect-[16/10] md:aspect-auto'
                    : 'aspect-[16/10]'
                }`}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 font-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-black/80 text-[#f2efe9] border border-white/15">
                  {article.issue} · {article.category}
                </span>
              </div>

              <div
                className={`p-6 md:p-8 flex flex-col justify-between gap-6 ${
                  idx === 0 && cat === 'all' ? 'md:col-span-6' : 'flex-1'
                }`}
              >
                <div>
                  <div
                    className="flex items-center justify-between gap-2 font-tech text-[10px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--ink-faint)' }}
                  >
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2
                    className={`mt-4 font-sans font-semibold tracking-tight leading-snug group-hover:text-[var(--accent)] transition-colors ${
                      idx === 0 && cat === 'all' ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'
                    }`}
                  >
                    {article.title}
                  </h2>
                  <p className="mt-2 font-editorial italic text-lg leading-snug" style={{ color: 'var(--ink-dim)' }}>
                    {article.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-faint)' }}>
                    {article.summary}
                  </p>
                </div>

                <div
                  className="pt-4 border-t flex items-center justify-between gap-3"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div>
                    <span
                      className="block font-tech text-[9px] uppercase tracking-[0.14em]"
                      style={{ color: 'var(--ink-faint)' }}
                    >
                      {article.statLabel}
                    </span>
                    <span className="font-tech text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                      {article.statValue}
                    </span>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 font-tech text-[11px] uppercase tracking-[0.14em]"
                    style={{ color: 'var(--ink)' }}
                  >
                    Read Deep Dive <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer */}
        <footer
          className="mt-24 pt-10 border-t flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6"
          style={{ borderColor: 'var(--line)' }}
        >
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-[0.16em] transition-colors hover:text-[var(--accent)]"
            style={{ color: 'var(--ink)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Main Portfolio</span>
          </button>
          <p className="font-tech text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-faint)' }}>
            Note: Industry figures compiled from cited public reports &amp; illustrative estimates.
          </p>
        </footer>
      </div>

      {/* Long-Form Research Reader Drawer */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex justify-end bg-black/75"
            onClick={() => setActive(null)}
          >
            <motion.article
              ref={drawerRef}
              onScroll={handleDrawerScroll}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-3xl overflow-y-auto border-l"
              style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line-strong)' }}
            >
              {/* Sticky Header + Reading Progress */}
              <div
                className="sticky top-0 z-20 border-b"
                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
              >
                <div className="flex items-center justify-between gap-4 px-6 md:px-10 py-4">
                  <span
                    className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.18em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {active.issue} · {active.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline font-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-faint)' }}>
                      {Math.round(readProgress * 100)}% read
                    </span>
                    <button
                      onClick={() => setActive(null)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border hover:border-[var(--accent)] transition-colors"
                      style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                      aria-label="Close essay"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="h-[2px] w-full" style={{ backgroundColor: 'var(--line)' }}>
                  <div
                    className="h-full origin-left transition-transform duration-100"
                    style={{
                      transform: `scaleX(${readProgress})`,
                      backgroundColor: 'var(--accent)',
                    }}
                  />
                </div>
              </div>

              <div className="px-6 md:px-12 py-8 md:py-12">
                {/* Title Block */}
                <p className="font-tech text-xs uppercase tracking-[0.16em]" style={{ color: 'var(--ink-faint)' }}>
                  {active.date} · {active.readTime} · By {PROFILE.name}
                </p>
                <h2 className="mt-3 font-editorial text-4xl sm:text-5xl leading-[1.04]">
                  {active.title}
                </h2>
                <p className="mt-4 text-base md:text-lg leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                  {active.subtitle}
                </p>

                {/* Hero Photo */}
                <div className="mt-7 overflow-hidden border aspect-[16/9]" style={{ borderColor: 'var(--line)' }}>
                  <img src={active.image} alt={active.title} className="h-full w-full object-cover" />
                </div>

                {/* TL;DR Executive Summary */}
                <div
                  className="mt-8 border-l-2 p-5 md:p-6"
                  style={{
                    borderColor: 'var(--accent)',
                    backgroundColor: 'var(--bg-elev)',
                  }}
                >
                  <p className="font-tech text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--accent)' }}>
                    Executive Summary / TL;DR
                  </p>
                  <p className="text-sm md:text-[15px] leading-relaxed" style={{ color: 'var(--ink)' }}>
                    {active.tldr}
                  </p>
                </div>

                {/* Key Metrics Strip */}
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {active.keyMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="border p-4"
                      style={{
                        borderColor: m.tone === 'alert' ? 'var(--accent)' : 'var(--line)',
                        backgroundColor: m.tone === 'alert' ? 'var(--accent-soft)' : 'var(--bg-card)',
                      }}
                    >
                      <p className="font-tech text-[9px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-faint)' }}>
                        {m.label}
                      </p>
                      <p
                        className="font-sans text-xl md:text-2xl font-bold mt-1"
                        style={{ color: m.tone === 'alert' ? 'var(--accent)' : 'var(--ink)' }}
                      >
                        {m.value}
                      </p>
                      <p className="text-[11px] mt-1 leading-snug" style={{ color: 'var(--ink-dim)' }}>
                        {m.note}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Structured Deep-Dive Sections */}
                <div className="mt-12 space-y-12">
                  {active.sections.map((section) => (
                    <section key={section.heading}>
                      <h3 className="font-sans text-2xl md:text-[26px] font-semibold tracking-tight mb-4">
                        {section.heading}
                      </h3>

                      <div className="space-y-4 text-[15px] md:text-base leading-[1.8]" style={{ color: 'var(--ink-dim)' }}>
                        {section.paragraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>

                      {section.quote && (
                        <blockquote
                          className="my-7 border-l-2 pl-5 py-1 font-editorial italic text-2xl md:text-[28px] leading-snug"
                          style={{ borderColor: 'var(--accent)', color: 'var(--ink)' }}
                        >
                          &ldquo;{section.quote}&rdquo;
                        </blockquote>
                      )}

                      {section.bars && (
                        <div
                          className="my-7 border p-5 md:p-6 space-y-4"
                          style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-card)' }}
                        >
                          <p className="font-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--ink-faint)' }}>
                            {section.bars.title}
                          </p>
                          <div className="space-y-3.5">
                            {section.bars.items.map((bar) => (
                              <div key={bar.label}>
                                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                                  <span style={{ color: 'var(--ink)' }}>{bar.label}</span>
                                  <span
                                    className="font-tech font-semibold shrink-0"
                                    style={{ color: bar.highlight ? 'var(--accent)' : 'var(--ink-dim)' }}
                                  >
                                    {bar.display}
                                  </span>
                                </div>
                                <div
                                  className="h-2.5 w-full overflow-hidden rounded-sm"
                                  style={{ backgroundColor: 'var(--line)' }}
                                >
                                  <motion.div
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: Math.max(bar.value, 2) / 100 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                                    className="h-full w-full origin-left"
                                    style={{
                                      backgroundColor: bar.highlight ? 'var(--accent)' : 'var(--ink-dim)',
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {section.table && (
                        <div className="my-7 overflow-x-auto border" style={{ borderColor: 'var(--line)' }}>
                          <table className="w-full text-left border-collapse text-sm">
                            <thead>
                              <tr
                                className="border-b"
                                style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
                              >
                                {section.table.headers.map((h) => (
                                  <th
                                    key={h}
                                    className="p-3.5 font-tech text-[10px] uppercase tracking-[0.14em]"
                                    style={{ color: 'var(--accent)' }}
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="border-b last:border-b-0"
                                  style={{ borderColor: 'var(--line)' }}
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`p-3.5 ${cIdx === 0 ? 'font-medium' : ''}`}
                                      style={{ color: cIdx === 0 ? 'var(--ink)' : 'var(--ink-dim)' }}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {section.bullets && (
                        <div
                          className="my-7 border p-6"
                          style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
                        >
                          {section.bullets.title && (
                            <h4 className="font-sans text-base font-semibold mb-3">{section.bullets.title}</h4>
                          )}
                          <ul className="space-y-3 text-sm leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                            {section.bullets.items.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                                  style={{ backgroundColor: 'var(--accent)' }}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {section.callout && (
                        <div
                          className="my-7 border p-5 flex items-start gap-3"
                          style={{
                            borderColor: section.callout.tone === 'alert' ? 'var(--accent)' : 'var(--line-strong)',
                            backgroundColor:
                              section.callout.tone === 'alert' ? 'var(--accent-soft)' : 'var(--bg-card)',
                          }}
                        >
                          <AlertTriangle
                            className="h-4 w-4 shrink-0 mt-0.5"
                            style={{ color: 'var(--accent)' }}
                          />
                          <div>
                            <p
                              className="font-tech text-[10px] uppercase tracking-[0.18em] mb-1"
                              style={{ color: 'var(--accent)' }}
                            >
                              {section.callout.label}
                            </p>
                            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink)' }}>
                              {section.callout.text}
                            </p>
                          </div>
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                {/* Final Verdict */}
                <div
                  className="mt-12 border p-6 md:p-7"
                  style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}
                >
                  <p
                    className="inline-flex items-center gap-2 font-tech text-[10px] uppercase tracking-[0.2em] mb-2.5"
                    style={{ color: 'var(--accent)' }}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    The Verdict
                  </p>
                  <p className="text-sm md:text-base leading-relaxed font-medium" style={{ color: 'var(--ink)' }}>
                    {active.verdict}
                  </p>
                </div>

                {/* Primary Sources */}
                <div className="mt-10 pt-6 border-t" style={{ borderColor: 'var(--line)' }}>
                  <h4 className="font-tech text-[10px] uppercase tracking-[0.16em] mb-3" style={{ color: 'var(--ink-faint)' }}>
                    References &amp; Data Sources
                  </h4>
                  <ul className="space-y-1.5 font-tech text-[11px] leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                    {active.references.map((ref, idx) => (
                      <li key={ref}>
                        {idx + 1}. {ref}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prev / Next Essay Navigation */}
                <div
                  className="mt-12 pt-6 border-t grid grid-cols-1 sm:grid-cols-2 gap-4"
                  style={{ borderColor: 'var(--line)' }}
                >
                  {prevArticle && (
                    <button
                      onClick={() => setActive(prevArticle)}
                      className="group flex flex-col items-start text-left p-4 border transition-colors hover:border-[var(--accent)]"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <span className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-faint)' }}>
                        <ArrowLeft className="h-3 w-3" /> Previous Essay
                      </span>
                      <span className="mt-1.5 font-sans font-semibold text-sm group-hover:text-[var(--accent)] transition-colors">
                        {prevArticle.title}
                      </span>
                    </button>
                  )}
                  {nextArticle && (
                    <button
                      onClick={() => setActive(nextArticle)}
                      className="group flex flex-col items-end text-right p-4 border transition-colors hover:border-[var(--accent)]"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <span className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-faint)' }}>
                        Next Essay <ArrowRight className="h-3 w-3" />
                      </span>
                      <span className="mt-1.5 font-sans font-semibold text-sm group-hover:text-[var(--accent)] transition-colors">
                        {nextArticle.title}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
