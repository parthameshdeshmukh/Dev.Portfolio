import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CarEasterEggs } from './components/CarEasterEggs';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDrawer } from './components/ProjectDrawer';
import { InteractiveLab } from './components/InteractiveLab';
import { AboutSection } from './components/AboutSection';
import { TorqueTalkSection } from './components/TorqueTalkSection';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { TorqueTalkPage } from './pages/TorqueTalkPage';
import { ProjectItem, TorqueArticle } from './data/portfolio';

const SECTION_IDS = ['home', 'projects', 'lab', 'about', 'contact'];

function getInitialRoute(): 'home' | 'torquetalk' {
  return window.location.pathname.startsWith('/torquetalk') ? 'torquetalk' : 'home';
}

export function App() {
  const [route, setRoute] = useState<'home' | 'torquetalk'>(getInitialRoute);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('pd-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      /* ignore */
    }
    return 'dark';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [initialArticle, setInitialArticle] = useState<TorqueArticle | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [trackMode, setTrackMode] = useState(false);
  const [launchSignal, setLaunchSignal] = useState(0);

  // Sync theme & track mode attributes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('pd-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-track', trackMode ? 'true' : 'false');
  }, [trackMode]);

  // Browser back/forward support
  useEffect(() => {
    const onPop = () => setRoute(getInitialRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Route & section navigation helper
  const navigate = useCallback((nextRoute: 'home' | 'torquetalk', sectionId?: string) => {
    const targetPath = nextRoute === 'torquetalk' ? '/torquetalk' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);

    if (nextRoute === 'home') {
      if (sectionId && sectionId !== 'home') {
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, []);

  // Active section tracker (only on home route)
  useEffect(() => {
    if (route !== 'home') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45], rootMargin: '-12% 0px -20% 0px' }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [route]);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );

  const openArticleOnPage = useCallback(
    (article: TorqueArticle) => {
      setInitialArticle(article);
      navigate('torquetalk');
    },
    [navigate]
  );

  const clearInitialArticle = useCallback(() => setInitialArticle(null), []);
  const toggleTrackMode = useCallback(() => setTrackMode((prev) => !prev), []);
  const triggerLaunch = useCallback(() => setLaunchSignal((n) => n + 1), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <div className="ambient-grid" aria-hidden />
        <ScrollProgressBar />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          activeSection={activeSection}
          route={route}
          onNavigate={navigate}
          onLogoTripleClick={triggerLaunch}
        />

        <AnimatePresence mode="wait">
          {route === 'home' ? (
            <motion.main
              key="home-page"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <Hero />
              <ProjectsSection onSelectProject={setSelectedProject} />
              <InteractiveLab />
              <AboutSection />
              <TorqueTalkSection onOpenTorqueTalk={() => navigate('torquetalk')} />
              <ContactSection />
            </motion.main>
          ) : (
            <motion.div
              key="torque-page"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <TorqueTalkPage
                onBack={() => navigate('home', 'home')}
                initialArticle={initialArticle}
                onClearInitialArticle={clearInitialArticle}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <CarEasterEggs
          trackMode={trackMode}
          onToggleTrackMode={toggleTrackMode}
          launchSignal={launchSignal}
        />

        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelect={setSelectedProject}
        />

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectProject={setSelectedProject}
          onOpenArticle={openArticleOnPage}
          onNavigate={navigate}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
