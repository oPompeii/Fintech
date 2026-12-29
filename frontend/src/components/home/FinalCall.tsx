import { Link } from 'react-router-dom';
import Photo, { PHOTOS } from './Photo';

export default function FinalCall() {
  return (
    <section className="relative flex min-h-[max(92svh,560px)] items-end overflow-hidden bg-night text-paper">
      <div data-photo-drift className="absolute inset-x-0 -inset-y-[10%]">
        <Photo id={PHOTOS.city} className="object-[50%_35%]" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/20"
      />
      <div className="relative mx-auto flex w-full max-w-[1376px] flex-col gap-8 px-4 pb-14 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:pb-20">
        <h2 className="max-w-[6.5em] font-display text-[clamp(48px,7.2vw,120px)] leading-[1.04] tracking-[-0.02em]">
          <span data-reveal-title className="block">
            Comece por este mês.
          </span>
        </h2>
        <div className="flex-none lg:pb-4">
          <Link
            data-magnetic
            to="/register"
            className="btn min-h-[56px] bg-signal px-9 text-on-signal"
          >
            Criar conta gratuita
          </Link>
        </div>
      </div>
    </section>
  );
}
