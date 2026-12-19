import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectDrawer({ project, onClose, onSelect }: ProjectDrawerProps) {
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    setActiveImg(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      const idx = PROJECTS.findIndex((p) => p.id === project.id);
      if (e.key === 'ArrowRight') onSelect(PROJECTS[(idx + 1) % PROJECTS.length]);
      if (e.key === 'ArrowLeft')
        onSelect(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onSelect]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  const images = project ? (project.gallery?.length ? project.gallery : [project.coverImage]) : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex justify-end bg-black/75"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full w-full max-w-3xl overflow-y-auto border-l"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line-strong)' }}
          >
            {/* Sticky Drawer Topbar */}
            <div
              className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b px-6 md:px-10 py-4"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg)' }}
            >
              <div className="font-tech text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
                Case Study {project.index} / {String(PROJECTS.length).padStart(2, '0')}
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 md:px-10 py-8 md:py-10">
              <p className="font-tech text-xs uppercase tracking-[0.18em] mb-3" style={{ color: 'var(--ink-faint)' }}>
                {project.categoryLabel} · {project.year} · {project.role}
              </p>
              <h2 className="font-sans text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.04]">
                {project.title}
              </h2>
              <p className="mt-4 text-base md:text-lg leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                {project.summary}
              </p>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.02]"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              </div>

              {/* Hero Image / Gallery */}
              <div className="mt-9">
                <div className="overflow-hidden border aspect-[16/10] bg-[#101012]" style={{ borderColor: 'var(--line)' }}>
                  <img
                    src={images[activeImg]}
                    alt={`${project.title} screen ${activeImg + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                {images.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {images.map((src, i) => (
                      <button
                        key={src}
                        onClick={() => setActiveImg(i)}
                        className="relative h-14 w-24 shrink-0 overflow-hidden border transition-all"
                        style={{
                          borderColor: activeImg === i ? 'var(--accent)' : 'var(--line)',
                          opacity: activeImg === i ? 1 : 0.55,
                        }}
                      >
                        <img src={src} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Metrics Strip */}
              <div className="mt-9 grid grid-cols-3 gap-4 border-y py-5" style={{ borderColor: 'var(--line)' }}>
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-tech text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-faint)' }}>
                      {m.label}
                    </p>
                    <p className="font-sans text-lg md:text-xl font-semibold mt-1">{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Challenge & Solution */}
              <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-tech text-xs uppercase tracking-[0.18em] mb-3" style={{ color: 'var(--accent)' }}>
                    The Challenge
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-tech text-xs uppercase tracking-[0.18em] mb-3" style={{ color: 'var(--accent)' }}>
                    The Approach
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-9">
                <h3 className="font-tech text-xs uppercase tracking-[0.18em] mb-4" style={{ color: 'var(--ink-faint)' }}>
                  Key Engineering Highlights
                </h3>
                <ul className="space-y-3">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                      <span style={{ color: 'var(--ink)' }}>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mt-9">
                <h3 className="font-tech text-xs uppercase tracking-[0.18em] mb-3" style={{ color: 'var(--ink-faint)' }}>
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-tech text-xs px-3 py-1 rounded-full border"
                      style={{ borderColor: 'var(--line-strong)', color: 'var(--ink)' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prev / Next Navigation */}
              <div
                className="mt-12 pt-6 border-t grid grid-cols-2 gap-4"
                style={{ borderColor: 'var(--line)' }}
              >
                {prevProject && (
                  <button
                    onClick={() => onSelect(prevProject)}
                    className="group flex flex-col items-start text-left p-4 border transition-colors hover:border-[var(--accent)]"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-faint)' }}>
                      <ArrowLeft className="h-3 w-3" /> Previous
                    </span>
                    <span className="mt-1 font-sans font-semibold text-sm md:text-base group-hover:text-[var(--accent)] transition-colors">
                      {prevProject.title}
                    </span>
                  </button>
                )}
                {nextProject && (
                  <button
                    onClick={() => onSelect(nextProject)}
                    className="group flex flex-col items-end text-right p-4 border transition-colors hover:border-[var(--accent)]"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-faint)' }}>
                      Next <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="mt-1 font-sans font-semibold text-sm md:text-base group-hover:text-[var(--accent)] transition-colors">
                      {nextProject.title}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
