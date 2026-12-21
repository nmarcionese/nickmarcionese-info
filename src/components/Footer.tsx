import { profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 sm:flex-row">
        <div className="flex items-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-mono text-sm font-semibold text-white transition-colors hover:text-blue-400"
          >
            <span className="text-blue-400">&#123;</span>NM
            <span className="text-blue-400">&#125;</span>
          </a>
          <span aria-hidden="true" className="text-slate-700">
            ·
          </span>
          <span>
            &copy; {year} {profile.name}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="font-mono text-xs text-slate-400 transition-colors hover:text-white"
          >
            /blog
          </a>
          <a
            href={`mailto:${profile.socials.email}`}
            className="font-mono text-xs text-slate-400 transition-colors hover:text-white"
          >
            {profile.socials.email}
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
