import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SystemsSection } from './components/SystemsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogPostPage } from './components/BlogPostPage';
import { getPostBySlug } from './data/blog';

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname || '/';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath: string, hash?: string) => {
    const normalized = normalizePath(nextPath);
    const targetUrl = hash ? `${normalized}#${hash}` : normalized;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }

    setPathname(normalized);

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      });
    }
  }, []);

  // Resolve blog routes
  let content = (
    <>
      <Hero />
      <AboutSection />
      <SystemsSection onNavigate={navigate} />
      <ExperienceSection />
      <ContactSection />
    </>
  );

  if (pathname === '/blog') {
    content = <BlogIndexPage onNavigate={navigate} />;
  } else if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const post = getPostBySlug(slug);
    content = post ? (
      <BlogPostPage post={post} onNavigate={navigate} />
    ) : (
      <BlogIndexPage onNavigate={navigate} />
    );
  }

  return (
    <div className="min-h-screen bg-[#080a0f] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar currentPath={pathname} onNavigate={navigate} />

      <main id="main-content">{content}</main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
