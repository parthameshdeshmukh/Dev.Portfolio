import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Copy,
  FileDown,
  Layers,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem, TORQUE_ARTICLES, TorqueArticle } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectProject: (p: ProjectItem) => void;
  onOpenArticle: (a: TorqueArticle) => void;
  onNavigate: (route: 'home' | 'torquetalk', sectionId?: string) => void;
}

interface ActionItem {
  id: string;
  group: string;
  label: string;
  sub?: string;
  icon: 'nav' | 'project' | 'article' | 'theme' | 'copy' | 'download';
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
  onOpenArticle,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const actions = useMemo<ActionItem[]>(() => {
    const base: ActionItem[] = [
      { id: 'n-home', group: 'Navigate', label: 'Home', icon: 'nav', run: () => { onClose(); onNavigate('home', 'home'); } },
      { id: 'n-work', group: 'Navigate', label: 'Selected Works', icon: 'nav', run: () => { onClose(); onNavigate('home', 'projects'); } },
      { id: 'n-lab', group: 'Navigate', label: 'Interactive CSS Lab', icon: 'nav', run: () => { onClose(); onNavigate('home', 'lab'); } },
      { id: 'n-about', group: 'Navigate', label: 'Experience & Stack', icon: 'nav', run: () => { onClose(); onNavigate('home', 'about'); } },
      { id: 'n-torque', group: 'Pages', label: 'TorqueTalk Journal (Separate Page)', icon: 'article', run: () => { onClose(); onNavigate('torquetalk'); } },
      { id: 'n-contact', group: 'Navigate', label: 'Contact', icon: 'nav', run: () => { onClose(); onNavigate('home', 'contact'); } },
      {
        id: 'a-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Studio Print (Light)' : 'Switch to Night Telemetry (Dark)',
        icon: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'a-copy',
        group: 'Actions',
        label: 'Copy email address',
        sub: PROFILE.email,
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          onClose();
        },
      },
      {
        id: 'a-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        icon: 'download',
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumePath;
          a.download = PROFILE.resumeFilename;
          a.click();
          onClose();
        },
      },
    ];

    const projectItems: ActionItem[] = PROJECTS.map((p) => ({
      id: `p-${p.id}`,
      group: 'Projects',
      label: p.title,
      sub: p.categoryLabel,
      icon: 'project',
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const articleItems: ActionItem[] = TORQUE_ARTICLES.map((a) => ({
      id: `t-${a.id}`,
      group: 'TorqueTalk',
      label: a.title,
      sub: a.category,
      icon: 'article',
      run: () => {
        onClose();
        onOpenArticle(a);
      },
    }));

    return [...base, ...projectItems, ...articleItems];
  }, [theme, onClose, onToggleTheme, onSelectProject, onOpenArticle, onNavigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.sub?.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const renderIcon = (type: ActionItem['icon']) => {
    if (type === 'project') return <Layers className="h-4 w-4" />;
    if (type === 'article') return <BookOpen className="h-4 w-4" />;
    if (type === 'theme') return theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />;
    if (type === 'copy') return <Copy className="h-4 w-4" />;
    if (type === 'download') return <FileDown className="h-4 w-4" />;
    return <Compass className="h-4 w-4" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/70 px-4 pt-[14vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border shadow-2xl"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--line-strong)' }}
          >
            <div className="flex items-center gap-3 border-b px-4 py-3.5" style={{ borderColor: 'var(--line)' }}>
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, TorqueTalk essay, or action..."
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: 'var(--ink)' }}
              />
              <span
                className="font-tech text-[10px] border px-1.5 py-0.5 rounded"
                style={{ borderColor: 'var(--line)', color: 'var(--ink-faint)' }}
              >
                ESC
              </span>
            </div>

            <div className="max-h-[380px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center font-tech text-xs" style={{ color: 'var(--ink-faint)' }}>
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    onClick={item.run}
                    className="group flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-[var(--accent-soft)] rounded"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span style={{ color: 'var(--accent)' }}>{renderIcon(item.icon)}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{item.label}</p>
                        <p className="font-tech text-[10px] uppercase tracking-[0.12em]" style={{ color: 'var(--ink-faint)' }}>
                          {item.group}
                          {item.sub ? ` · ${item.sub}` : ''}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: 'var(--accent)' }}
                    />
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
