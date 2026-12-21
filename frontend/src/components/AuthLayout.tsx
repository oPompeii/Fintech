import type { ReactNode } from 'react';
import photo from '../assets/hero-mini-fintech.jpg';
import Brand from './Brand';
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
      <div
        className="h-44 flex-none bg-cover px-4 pt-6 text-paper lg:hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.75)), linear-gradient(rgba(128,128,128,.55), rgba(128,128,128,.55)), url(${photo})`,
          // The gray layer only lowers the saturation of the photo
          backgroundBlendMode: 'normal, saturation, normal',
          backgroundPosition: '30% center',
        }}
      >
        <Brand />
      </div>

      {/* Desktop brand panel */}
      <div
        className={`hidden flex-col justify-between bg-panel p-16 text-paper lg:flex ${
          panelSide === 'right' ? 'lg:order-2' : ''
        }`}
      >
        <Brand />
        <div className="max-w-md">
          <p className="text-4xl font-bold leading-tight tracking-tight">{headline}</p>
          <p className="mt-5 leading-relaxed text-gold">{description}</p>
        </div>
        <p className="text-sm text-gold">© {new Date().getFullYear()} Mini Fintech</p>
      </div>

      <main className="-mt-6 flex flex-1 justify-center rounded-t-3xl bg-bg px-4 py-8 lg:mt-0 lg:items-center lg:rounded-none">
        <div className="w-full max-w-sm">{children}</div>
      </main>

      <ThemeToggle
        className={`absolute right-4 top-6 text-paper lg:right-6 ${
          panelSide === 'left' ? 'lg:text-accent' : ''
        }`}
      />
    </div>
  );
}
