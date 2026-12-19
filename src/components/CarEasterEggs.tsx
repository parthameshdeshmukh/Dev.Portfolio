import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Gauge, Zap } from 'lucide-react';

interface GearState {
  gear: string;
  rpm: number;
  label: string;
  pct: number;
}

const GEARS: GearState[] = [
  { gear: 'N', rpm: 900, label: 'Idle · Ready to ship', pct: 12 },
  { gear: '1', rpm: 4200, label: 'git init · Clutch out', pct: 46 },
  { gear: '2', rpm: 5600, label: 'npm run dev · Warming tires', pct: 62 },
  { gear: '3', rpm: 6700, label: 'React + TS · Finding apex', pct: 74 },
  { gear: '4', rpm: 7400, label: 'REST APIs · Full throttle', pct: 82 },
  { gear: '5', rpm: 8100, label: 'Zero TS errors · Flying lap', pct: 90 },
  { gear: '6', rpm: 8850, label: 'Production build · Overdrive', pct: 98 },
  { gear: 'R', rpm: 3100, label: 'git revert HEAD · Backing up', pct: 34 },
];

interface CarEasterEggsProps {
  trackMode: boolean;
  onToggleTrackMode: () => void;
  launchSignal: number;
}

export function CarEasterEggs({
  trackMode,
  onToggleTrackMode,
  launchSignal,
}: CarEasterEggsProps) {
  const [gearIdx, setGearIdx] = useState(0);
  const [showGearHud, setShowGearHud] = useState(false);
  const [showLaunch, setShowLaunch] = useState(false);
  const [launchStep, setLaunchStep] = useState('ARMING');
  const [showTrackToast, setShowTrackToast] = useState(false);

  const hideTimer = useRef<number | null>(null);
  const keyBuffer = useRef('');

  // DevTools console greeting for fellow engineers
  useEffect(() => {
    const badgeStyle =
      'background:#ff4d29;color:#0b0b0c;font-weight:700;padding:4px 8px;border-radius:3px;font-family:monospace;';
    const textStyle = 'color:#a5a096;font-family:monospace;font-size:12px;';
    console.log('%cPD® TELEMETRY READY', badgeStyle);
    console.log(
      '%cBuilt by Prathamesh Deshmukh — Mumbai.\nEaster eggs unlocked:\n  • Press [G] anywhere to shift gears\n  • Type "redline" to toggle Track Mode\n  • Triple-click the PD® dot for Launch Control\n  • Press [⌘K] / [Ctrl+K] for quick jump',
      textStyle
    );
  }, []);

  // Keyboard listeners: [G] Gear Shifter + "redline" secret phrase
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();

      if (k === 'g') {
        setGearIdx((prev) => (prev + 1) % GEARS.length);
        setShowGearHud(true);
        if (hideTimer.current) window.clearTimeout(hideTimer.current);
        hideTimer.current = window.setTimeout(() => setShowGearHud(false), 2600);
      }

      if (/^[a-z]$/.test(k)) {
        keyBuffer.current = (keyBuffer.current + k).slice(-10);
        if (keyBuffer.current.endsWith('redline')) {
          keyBuffer.current = '';
          onToggleTrackMode();
          setShowTrackToast(true);
          window.setTimeout(() => setShowTrackToast(false), 2400);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, [onToggleTrackMode]);

  // Triple-click PD® Launch Control sequence
  useEffect(() => {
    if (launchSignal === 0) return;
    setShowLaunch(true);
    setLaunchStep('HOLD RPM · 4,800');
    const t1 = window.setTimeout(() => setLaunchStep('STAGING · 3'), 260);
    const t2 = window.setTimeout(() => setLaunchStep('BOOST · 2'), 540);
    const t3 = window.setTimeout(() => setLaunchStep('LAUNCH · 0–100 IN 2.4ms'), 820);
    const t4 = window.setTimeout(() => setShowLaunch(false), 2300);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [launchSignal]);

  const currentGear = GEARS[gearIdx];

  return (
    <>
      {/* Bottom-left Gear Shift Telemetry HUD */}
      <AnimatePresence>
        {showGearHud && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 left-5 z-[95] flex items-center gap-4 border px-4 py-3 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: currentGear.rpm >= 8000 ? 'var(--accent)' : 'var(--line-strong)',
            }}
          >
            <div
              className="flex h-11 w-11 items-center justify-center rounded border font-sans text-2xl font-bold tabular-nums"
              style={{
                borderColor: 'var(--accent)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              {currentGear.gear}
            </div>
            <div className="min-w-[175px]">
              <div className="flex items-center justify-between gap-3 font-tech text-[10px] uppercase tracking-[0.14em]">
                <span style={{ color: 'var(--ink-faint)' }}>GEARBOX</span>
                <span
                  className="tabular-nums font-semibold"
                  style={{ color: currentGear.rpm >= 8000 ? 'var(--accent)' : 'var(--ink)' }}
                >
                  {currentGear.rpm.toLocaleString()} RPM
                </span>
              </div>
              {/* RPM Bar */}
              <div className="mt-1.5 h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--line)' }}>
                <motion.div
                  initial={false}
                  animate={{ scaleX: currentGear.pct / 100 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="h-full w-full origin-left rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </div>
              <p className="mt-1.5 font-tech text-[10px]" style={{ color: 'var(--ink-dim)' }}>
                {currentGear.label}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Track Mode Toggle Toast */}
      <AnimatePresence>
        {showTrackToast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[95] flex items-center gap-2.5 rounded-full border px-5 py-2 font-tech text-xs uppercase tracking-[0.16em] shadow-xl"
            style={{
              backgroundColor: 'var(--accent)',
              borderColor: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{trackMode ? 'Track Mode Engaged · 9,000 RPM' : 'Street Mode Restored'}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Triple-Click Launch Control Banner */}
      <AnimatePresence>
        {showLaunch && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-[95] flex items-center gap-3 border px-5 py-3 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--accent)',
            }}
          >
            <Zap className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <div>
              <p className="font-tech text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
                Launch Control
              </p>
              <p className="font-tech text-xs font-semibold tabular-nums mt-0.5">
                {launchStep}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent tiny Track Mode pill when active */}
      <AnimatePresence>
        {trackMode && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={onToggleTrackMode}
            className="fixed bottom-5 right-5 z-[85] inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-tech text-[10px] uppercase tracking-[0.16em] shadow-lg transition-transform hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--accent)',
              color: 'var(--accent)',
            }}
            title="Click to exit Track Mode"
          >
            <Gauge className="h-3.5 w-3.5" />
            <span>Track Mode · Exit</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
