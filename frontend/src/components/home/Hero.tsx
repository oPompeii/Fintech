import { Link } from 'react-router-dom';
import SplitText from '../reactbits/SplitText';
import Photo, { PHOTOS } from './Photo';

export default function Hero() {
  return (
    <section
      data-hero
      className="relative flex min-h-[max(100svh,600px)] flex-col justify-end overflow-hidden bg-night text-paper"
    >
      {/* Wider than the screen on desktop, so the person sits to the right of the title */}
      <div data-hero-scroll className="absolute inset-y-0 left-0 w-full lg:w-[130%]">
        <div data-hero-photo className="h-full origin-[60%_40%]">
          <Photo
            id={PHOTOS.sofa}
            sizes="(min-width: 1024px) 130vw, 170vh"
            className="object-[64%_30%] lg:object-[50%_27%]"
            eager
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-night via-night/70 via-45% to-night/10 lg:bg-gradient-to-r lg:from-night lg:via-night/60 lg:via-40% lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-night/80 to-transparent to-40%"
      />
      {/* Night that lifts from the photo when the page opens */}
      <div data-hero-night aria-hidden="true" className="absolute inset-0 bg-night opacity-0" />

      <div className="relative mx-auto w-full max-w-[1376px] px-4 pb-10 pt-24 lg:px-12 lg:pb-14">
        <SplitText
          tag="h1"
          text="Uma visão precisa do seu dinheiro."
          className="max-w-[7.2em] font-display text-[clamp(52px,min(7.2vw,14.5svh),132px)] leading-[1.04] tracking-[-0.02em]"
          splitType="lines"
          textAlign="left"
          trigger="load"
          from={{ yPercent: 125 }}
          to={{ yPercent: 0 }}
          ease="expo.out"
          delay={130}
          duration={1.5}
          mask
        />
        <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-center lg:gap-12">
          <div
            data-hero-item
            className="flex flex-col gap-2 font-semibold sm:flex-row sm:items-center sm:gap-8"
          >
            <Link
              data-magnetic
              to="/register"
              className="btn min-h-[56px] bg-signal px-9 text-on-signal"
            >
              Criar conta
            </Link>
            <Link
              to="/login"
              className="inline-flex min-h-[44px] items-center justify-center underline underline-offset-[6px]"
            >
              Já tenho conta
            </Link>
          </div>
          <p data-hero-item className="order-first max-w-[260px] leading-relaxed lg:order-none">
            Saldo, receitas e despesas em um único painel.
          </p>
        </div>
      </div>
    </section>
  );
}
