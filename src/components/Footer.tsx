import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050508] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-xs text-zinc-500">
          © 2026 Jogith Vijay <span aria-hidden="true">·</span> Computer Science Student & Aspiring
          Software Developer
        </p>

        <div className="flex items-center gap-6 text-xs text-zinc-400">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#education" className="transition-colors hover:text-white">
            Education
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-medium text-[#60a5fa] transition-colors hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
