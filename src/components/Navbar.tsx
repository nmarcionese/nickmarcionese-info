import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  const isBlogRoute = currentPath.startsWith('/blog');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 120) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isBlogRoute) {
      setActiveSection('');
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isBlogRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate('/', sectionId);
  };

  const handleRouteClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#080a0f]/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-[#080a0f]/40 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="/"
            onClick={(e) => handleRouteClick(e, '/')}
            className="group inline-flex items-center gap-1.5 rounded font-mono text-lg font-semibold tracking-tight text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
            aria-label={`${profile.name} — home`}
          >
            <span className="text-blue-400 transition-transform duration-200 group-hover:-translate-x-0.5">
              &#123;
            </span>
            <span>NM</span>
            <span className="text-blue-400 transition-transform duration-200 group-hover:translate-x-0.5">
              &#125;
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = !isBlogRoute && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleSectionClick(e, item.id)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${
                    isActive
                      ? 'bg-blue-500/10 text-white'
                      : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span className="mr-0.5 text-blue-400">#</span>
                  {item.label}
                </a>
              );
            })}

            <a
              href="/blog"
              onClick={(e) => handleRouteClick(e, '/blog')}
              className={`rounded-lg px-3.5 py-2 font-mono text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 ${
                isBlogRoute
                  ? 'bg-blue-500/15 text-white'
                  : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
              }`}
            >
              <span className="mr-0.5 text-blue-400">/</span>
              Blog
            </a>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 font-mono text-sm font-medium text-blue-300 transition-all hover:border-blue-400/70 hover:bg-blue-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] p-2 text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 md:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 flex h-full w-72 max-w-[82vw] flex-col border-l border-white/10 bg-[#0c1018] p-6 shadow-2xl transition-transform duration-200 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-base font-semibold text-white">
              <span className="text-blue-400">&#123;</span>NM
              <span className="text-blue-400">&#125;</span>
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-white/10 p-2 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-8 flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.id)}
                className="rounded-lg px-3 py-2.5 font-mono text-base text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                <span className="mr-1 text-blue-400">#</span>
                {item.label}
              </a>
            ))}
            <a
              href="/blog"
              onClick={(e) => handleRouteClick(e, '/blog')}
              className={`rounded-lg px-3 py-2.5 font-mono text-base transition-colors ${
                isBlogRoute
                  ? 'bg-blue-500/15 text-white'
                  : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              <span className="mr-1 text-blue-400">/</span>
              Blog
            </a>
          </nav>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2.5 font-mono text-sm font-medium text-blue-300 transition-colors hover:bg-blue-500/20 hover:text-white"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            View Resume
          </a>

          <div className="mt-auto border-t border-white/10 pt-5">
            <p className="font-mono text-xs text-slate-500">{profile.socials.email}</p>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-slate-300 transition-colors hover:border-blue-500/40 hover:text-white"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
