import type { ReactNode } from 'react';

interface InfoSectionProps {
  id: string;
  title: string;
  description: string;
  items: { title: string; description: string }[];
  children?: ReactNode;
}

export default function InfoSection({ id, title, description, items, children }: InfoSectionProps) {
  return (
    <section id={id} className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-[1216px] gap-8 px-4 py-12 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start gap-4 lg:sticky lg:top-12 lg:self-start">
          <h2 className="overflow-hidden pb-1 text-[28px] font-bold leading-tight text-title lg:text-4xl">
            <span data-reveal-title className="block">
              {title}
            </span>
          </h2>
          <p data-reveal className="leading-relaxed text-muted lg:text-[17px]">
            {description}
          </p>
          {children}
        </div>
        <dl>
          {items.map((item) => (
            <div key={item.title} data-row className="group relative py-6">
              <span
                data-row-line
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-line"
              />
              <div data-row-content className="grid gap-2 lg:grid-cols-[240px_1fr] lg:gap-6">
                <dt className="text-lg font-semibold transition-transform duration-300 lg:group-hover:translate-x-2">
                  {item.title}
                </dt>
                <dd className="leading-relaxed text-muted">{item.description}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
