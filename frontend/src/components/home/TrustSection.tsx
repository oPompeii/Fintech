import { useState } from 'react';
import SegmentedControl from '../SegmentedControl';

interface Item {
  title: string;
  description: string;
}

interface TrustSectionProps {
  security: Item[];
  stack: Item[];
  repoUrl: string;
}

type Tab = 'security' | 'stack';

const TABS: { value: Tab; label: string }[] = [
  { value: 'security', label: 'Seus dados' },
  { value: 'stack', label: 'Tecnologia' },
];

export default function TrustSection({ security, stack, repoUrl }: TrustSectionProps) {
  const [tab, setTab] = useState<Tab>('security');
  const items = tab === 'security' ? security : stack;

  return (
    <section id="seguranca" className="mx-auto max-w-[1376px] px-4 py-20 lg:px-12 lg:py-32">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-[clamp(42px,6vw,96px)] leading-[1.06] tracking-[-0.02em] text-title">
          <span data-reveal-title className="block">
            Por dentro do projeto
          </span>
        </h2>
        <div className="w-full lg:w-80">
          <SegmentedControl label="Assunto" value={tab} options={TABS} onChange={setTab} />
        </div>
      </div>

      <dl
        className={`mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:mt-20 ${
          items.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
        }`}
      >
        {items.map((item) => (
          <div key={item.title} className="sm:last:odd:col-span-2 lg:last:odd:col-span-1">
            <dt className="font-display text-2xl text-title">{item.title}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">{item.description}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 flex flex-wrap items-center gap-x-6 text-sm text-muted">
        Projeto de portfólio: prefira dados fictícios ao testar.
        <a
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center font-semibold text-accent underline underline-offset-4"
        >
          Ver código no GitHub
        </a>
      </p>
    </section>
  );
}
