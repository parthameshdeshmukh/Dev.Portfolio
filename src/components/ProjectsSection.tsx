import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, LayoutGrid, List } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All (6)' },
  { id: 'live', label: 'Live Sites (4)' },
  { id: 'fullstack', label: 'Full-Stack & Web3 (2)' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative z-10 py-24 md:py-28 border-b"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <p
              className="font-tech text-xs uppercase tracking-[0.2em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              02 / Selected Works — Curated 06
            </p>
            <h2 className="font-sans text-4xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.02]">
              Built to be{' '}
              <span className="font-editorial italic font-normal" style={{ color: 'var(--accent)' }}>
                felt,
              </span>{' '}
              not just clicked.
            </h2>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="flex flex-wrap items-center gap-1 rounded-full border p-1"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setFilter(f.id)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active ? 'var(--accent-ink)' : 'var(--ink-dim)',
                    }}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-center rounded-full border p-1"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-elev)' }}
            >
              <button
                onClick={() => setViewMode('gallery')}
                className="p-2 rounded-full transition-colors"
                style={{
                  backgroundColor: viewMode === 'gallery' ? 'var(--accent-soft)' : 'transparent',
                  color: viewMode === 'gallery' ? 'var(--accent)' : 'var(--ink-dim)',
                }}
                aria-label="Gallery view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('index')}
                className="p-2 rounded-full transition-colors"
                style={{
                  backgroundColor: viewMode === 'index' ? 'var(--accent-soft)' : 'transparent',
                  color: viewMode === 'index' ? 'var(--accent)' : 'var(--ink-dim)',
                }}
                aria-label="Index table view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Bento View (2 + 2 + 2 balanced asymmetric rhythm) */}
        {viewMode === 'gallery' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-7">
            {filtered.map((project, idx) => {
              const spanClass =
                filter === 'all'
                  ? idx === 0 || idx === 3 || idx === 4
                    ? 'lg:col-span-7'
                    : 'lg:col-span-5'
                  : 'lg:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: Math.min(idx * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className={`tick-frame group flex flex-col border overflow-hidden cursor-pointer transition-colors duration-200 hover:border-[var(--line-strong)] ${spanClass}`}
                  style={{
                    borderColor: 'var(--line)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101012]">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="font-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-black/80 text-[#f2efe9] border border-white/15">
                        {project.index} · {project.categoryLabel}
                      </span>
                      {project.liveUrl && (
                        <span
                          className="inline-flex items-center gap-1 font-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full font-semibold"
                          style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-ink)' }} />
                          Live
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-sans text-xl md:text-2xl font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                          {project.title}
                        </h3>
                        <span className="font-tech text-[11px] shrink-0 mt-1" style={{ color: 'var(--ink-faint)' }}>
                          {project.year}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-dim)' }}>
                        {project.tagline}
                      </p>
                    </div>

                    <div
                      className="mt-5 pt-4 border-t flex items-center justify-between gap-3"
                      style={{ borderColor: 'var(--line)' }}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="font-tech text-[10px] px-2 py-0.5 rounded border"
                            style={{ borderColor: 'var(--line)', color: 'var(--ink-dim)' }}
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 3 && (
                          <span className="font-tech text-[10px] px-1.5 py-0.5" style={{ color: 'var(--ink-faint)' }}>
                            +{project.stack.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 rounded-full border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            style={{ borderColor: 'var(--line)', color: 'var(--ink-dim)' }}
                            aria-label={`Open ${project.title} live site`}
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded-full border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          style={{ borderColor: 'var(--line)', color: 'var(--ink-dim)' }}
                          aria-label={`Open ${project.title} GitHub repository`}
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* Clean Index Table View */
          <div className="border-t" style={{ borderColor: 'var(--line)' }}>
            {filtered.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSelectProject(project);
                }}
                className="group grid grid-cols-12 items-center gap-4 border-b py-6 cursor-pointer transition-colors hover:bg-[var(--bg-elev)] px-2 md:px-4"
                style={{ borderColor: 'var(--line)' }}
              >
                <span className="col-span-2 md:col-span-1 font-tech text-xs" style={{ color: 'var(--accent)' }}>
                  {project.index}
                </span>
                <div className="col-span-7 md:col-span-4">
                  <h3 className="font-sans text-lg md:text-2xl font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
                </div>
                <span className="hidden md:block md:col-span-3 font-tech text-xs" style={{ color: 'var(--ink-dim)' }}>
                  {project.categoryLabel}
                </span>
                <span className="hidden lg:block lg:col-span-2 font-tech text-xs truncate" style={{ color: 'var(--ink-faint)' }}>
                  {project.stack.slice(0, 2).join(' · ')}
                </span>
                <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-3">
                  <span className="font-tech text-xs hidden sm:inline" style={{ color: 'var(--ink-faint)' }}>
                    {project.year}
                  </span>
                  <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Single clean GitHub link */}
        <div className="mt-12 flex justify-end">
          <a
            href="https://github.com/parthameshdeshmukh?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-tech text-xs uppercase tracking-[0.16em] border-b pb-1 transition-colors hover:text-[var(--accent)] hover:border-[var(--accent)]"
            style={{ color: 'var(--ink-dim)', borderColor: 'var(--line-strong)' }}
          >
            <span>More experiments on GitHub (25 repositories)</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
