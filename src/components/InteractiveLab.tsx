import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, RotateCcw } from 'lucide-react';

type LabMode = 'bento' | 'grid' | 'flex' | 'stack';

const PRESETS: { id: LabMode; label: string; desc: string }[] = [
  { id: 'bento', label: 'Bento', desc: 'Asymmetric editorial rhythm' },
  { id: 'grid', label: 'Grid 3×2', desc: 'Balanced equal columns' },
  { id: 'flex', label: 'Flex Row', desc: 'Dynamic wrapping axis' },
  { id: 'stack', label: 'Column', desc: 'Linear vertical stream' },
];

const MODULES = [
  { id: '01', name: 'Motion', note: 'Spring physics' },
  { id: '02', name: 'Type', note: 'Editorial scale' },
  { id: '03', name: 'Grid', note: 'CSS tracks' },
  { id: '04', name: 'Depth', note: 'Z-index layers' },
  { id: '05', name: 'Rhythm', note: 'Spacing ratio' },
  { id: '06', name: 'Craft', note: 'Micro details' },
];

export function InteractiveLab() {
  const [mode, setMode] = useState<LabMode>('bento');
  const [gap, setGap] = useState(14);
  const [radius, setRadius] = useState(12);
  const [stiffness, setStiffness] = useState(320);
  const [copied, setCopied] = useState(false);

  const snippet =
    mode === 'bento'
      ? `display: grid;\ngrid-template-columns: repeat(4, 1fr);\ngap: ${gap}px;\nborder-radius: ${radius}px;\n/* spring stiffness: ${stiffness} */`
      : mode === 'grid'
      ? `display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: ${gap}px;\nborder-radius: ${radius}px;\n/* spring stiffness: ${stiffness} */`
      : mode === 'flex'
      ? `display: flex;\nflex-wrap: wrap;\njustify-content: space-between;\ngap: ${gap}px;\nborder-radius: ${radius}px;`
      : `display: flex;\nflex-direction: column;\ngap: ${gap}px;\nborder-radius: ${radius}px;`;

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  const reset = () => {
    setMode('bento');
    setGap(14);
    setRadius(12);
    setStiffness(320);
  };

  const getGridClass = () => {
    if (mode === 'bento') return 'grid grid-cols-2 md:grid-cols-4 auto-rows-[108px]';
    if (mode === 'grid') return 'grid grid-cols-2 md:grid-cols-3 auto-rows-[120px]';
    if (mode === 'flex') return 'flex flex-wrap';
    return 'flex flex-col';
  };

  const getSpanClass = (idx: number) => {
    if (mode === 'bento') {
      if (idx === 0) return 'col-span-2 row-span-2';
      if (idx === 3) return 'col-span-2';
      return 'col-span-1';
    }
    if (mode === 'flex') {
      if (idx === 0 || idx === 4) return 'flex-[1_1_45%] min-h-[104px]';
      return 'flex-[1_1_22%] min-h-[104px]';
    }
    if (mode === 'stack') return 'w-full h-[54px]';
    return '';
  };

  return (
    <section
      id="lab"
      className="relative z-10 py-24 md:py-32 border-b"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className="font-tech text-xs uppercase tracking-[0.2em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              03 / Interactive Playground
            </p>
            <h2 className="font-sans text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.02]">
              Don’t take my word —{' '}
              <span className="font-editorial italic font-normal" style={{ color: 'var(--accent)' }}>
                play with the layout.
              </span>
            </h2>
          </div>

          <a
            href="https://css-visualizer-nine.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-tech text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] self-start"
            style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
          >
            <span>Open Full CSS Visualizer</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Sandbox Shell */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 border overflow-hidden"
          style={{ borderColor: 'var(--line-strong)', backgroundColor: 'var(--bg-card)' }}
        >
          {/* Left Controls */}
          <div
            className="lg:col-span-4 p-6 md:p-8 border-b lg:border-b-0 lg:border-r flex flex-col justify-between gap-8"
            style={{ borderColor: 'var(--line)' }}
          >
            <div className="space-y-7">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-tech text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--ink-faint)' }}>
                    Layout Mode
                  </span>
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-[0.12em] hover:text-[var(--accent)] transition-colors"
                    style={{ color: 'var(--ink-faint)' }}
                  >
                    <RotateCcw className="h-3 w-3" /> Reset
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {PRESETS.map((p) => {
                    const active = mode === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setMode(p.id)}
                        className="p-3 border text-left transition-all"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--line)',
                          backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        }}
                      >
                        <span
                          className="block font-sans text-sm font-semibold"
                          style={{ color: active ? 'var(--accent)' : 'var(--ink)' }}
                        >
                          {p.label}
                        </span>
                        <span className="block text-[11px] mt-0.5" style={{ color: 'var(--ink-faint)' }}>
                          {p.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-5">
                <label className="block">
                  <div className="flex justify-between font-tech text-[11px] uppercase tracking-[0.14em] mb-2">
                    <span style={{ color: 'var(--ink-dim)' }}>Gap</span>
                    <span style={{ color: 'var(--accent)' }}>{gap}px</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={28}
                    value={gap}
                    onChange={(e) => setGap(Number(e.target.value))}
                    className="lab-slider w-full"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between font-tech text-[11px] uppercase tracking-[0.14em] mb-2">
                    <span style={{ color: 'var(--ink-dim)' }}>Corner Radius</span>
                    <span style={{ color: 'var(--accent)' }}>{radius}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={32}
                    value={radius}
                    onChange={(e) => setRadius(Number(e.target.value))}
                    className="lab-slider w-full"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between font-tech text-[11px] uppercase tracking-[0.14em] mb-2">
                    <span style={{ color: 'var(--ink-dim)' }}>Spring Stiffness</span>
                    <span style={{ color: 'var(--accent)' }}>{stiffness}</span>
                  </div>
                  <input
                    type="range"
                    min={120}
                    max={520}
                    step={20}
                    value={stiffness}
                    onChange={(e) => setStiffness(Number(e.target.value))}
                    className="lab-slider w-full"
                  />
                </label>
              </div>
            </div>

            {/* Live CSS Readout */}
            <div className="border p-4" style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--ink-faint)' }}>
                  live.module.css
                </span>
                <button
                  onClick={copyCss}
                  className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-[0.12em] transition-colors hover:text-[var(--accent)]"
                  style={{ color: copied ? 'var(--accent)' : 'var(--ink-dim)' }}
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="font-tech text-[11px] leading-relaxed overflow-x-auto" style={{ color: 'var(--ink)' }}>
                {snippet}
              </pre>
            </div>
          </div>

          {/* Right Live Stage */}
          <div className="lg:col-span-8 p-6 md:p-10 blueprint-grid flex flex-col justify-center min-h-[400px]">
            <div className={getGridClass()} style={{ gap: `${gap}px` }}>
              {MODULES.map((mod, idx) => {
                const isAccent = idx === 0;
                return (
                  <motion.div
                    key={mod.id}
                    layout
                    transition={{ type: 'spring', stiffness, damping: 28, mass: 0.7 }}
                    style={{
                      borderRadius: `${radius}px`,
                      backgroundColor: isAccent ? 'var(--accent)' : 'var(--bg)',
                      color: isAccent ? 'var(--accent-ink)' : 'var(--ink)',
                      borderColor: isAccent ? 'var(--accent)' : 'var(--line-strong)',
                    }}
                    className={`border p-4 flex flex-col justify-between shadow-sm select-none ${getSpanClass(
                      idx
                    )}`}
                  >
                    <div className="flex items-center justify-between font-tech text-[10px] tracking-[0.16em] opacity-75">
                      <span>{mod.id}</span>
                      <span>{mode.toUpperCase()}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-sans font-semibold text-base md:text-lg tracking-tight">
                        {mod.name}
                      </span>
                      <span
                        className={`font-editorial italic text-sm opacity-80 ${
                          mode === 'stack' ? 'inline' : 'hidden sm:inline'
                        }`}
                      >
                        {mod.note}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
