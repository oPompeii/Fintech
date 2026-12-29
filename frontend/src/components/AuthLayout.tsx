import type { ReactNode } from 'react';
import Brand from './Brand';
import Photo, { PHOTOS } from './home/Photo';
import LegalLinks from './LegalLinks';
import ThemeToggle from './ThemeToggle';

interface AuthLayoutProps {
  panelSide: 'left' | 'right';
  headline: string;
  description: string;
  children: ReactNode;
}

export default function AuthLayout({
  panelSide,
  headline,
  description,
  children,
}: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-night lg:grid lg:grid-cols-2 lg:bg-bg">
      {/* Mobile banner */}
      <div className="relative h-44 flex-none overflow-hidden px-4 pt-6 text-paper lg:hidden">
        <div className="absolute inset-0">
          <Photo id={PHOTOS.terrace} className="object-[45%_40%]" eager />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night/70 to-night/25"
        />
        <div data-theme="dark" className="relative">
          <Brand />
        </div>
      </div>

      {/* Desktop brand panel */}
      <div
        className={`relative hidden overflow-hidden bg-night text-paper lg:block ${
          panelSide === 'right' ? 'lg:order-2' : ''
        }`}
      >
        <div className="absolute inset-0">
          <Photo id={PHOTOS.terrace} sizes="100vh" className="object-[45%_50%]" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night via-night/45 to-night/10"
        />
        <div className="relative flex h-full flex-col p-12">
          <div data-theme="dark">
            <Brand />
          </div>
          <div className="mt-auto max-w-md">
            <p className="font-display text-[clamp(38px,3.6vw,56px)] leading-[1.08] tracking-[-0.02em]">
              {headline}
            </p>
            <p className="mt-5 leading-relaxed">{description}</p>
          </div>
          <p className="mt-10 text-sm text-paper/80">© {new Date().getFullYear()} Mini Fintech</p>
        </div>
      </div>

      <main className="-mt-6 flex flex-1 justify-center rounded-t-3xl bg-bg px-4 py-8 lg:mt-0 lg:items-center lg:rounded-none">
        <div className="w-full max-w-sm">
          {children}
          <LegalLinks className="mt-6 text-muted" />
        </div>
      </main>

      <ThemeToggle
        className={`absolute right-4 top-6 text-paper lg:right-6 ${
          panelSide === 'left' ? 'lg:text-accent' : ''
        }`}
      />
    </div>
  );
}
