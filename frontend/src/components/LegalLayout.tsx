import { useEffect, type ReactNode } from 'react';
import { LEGAL_DATE } from '../utils/legal';
import Brand from './Brand';
import LegalLinks from './LegalLinks';
import ThemeToggle from './ThemeToggle';

interface LegalLayoutProps {
  title: string;
  intro: string;
  children: ReactNode;
}

export default function LegalLayout({ title, intro, children }: LegalLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="mx-auto flex min-h-screen max-w-[784px] flex-col px-4 lg:px-8">
      <header className="flex items-center justify-between gap-4 py-4 lg:py-6">
        <Brand />
        <ThemeToggle className="text-accent" />
      </header>
      <main className="flex-1 py-8 lg:py-12">
        <h1 className="font-display text-[clamp(42px,6vw,72px)] leading-[1.06] tracking-[-0.02em] text-title">
          {title}
        </h1>
        <p className="mt-4 text-sm text-muted">Última atualização: {LEGAL_DATE}</p>
        <p className="mt-6 text-lg leading-relaxed">{intro}</p>
        {children}
      </main>
      <footer className="border-t border-line py-6 text-muted">
        <LegalLinks />
      </footer>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-[28px] leading-tight text-title">{title}</h2>
      <div className="legal-text mt-4 flex flex-col gap-4 leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}
