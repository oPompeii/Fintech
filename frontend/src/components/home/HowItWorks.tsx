import Photo, { PHOTOS } from './Photo';

const STEPS = [
  {
    title: 'Crie sua conta',
    description:
      'Você precisa apenas de um e-mail e de uma senha com 6 ou mais caracteres. Não pedimos CPF, cartão nem dados do seu banco.',
  },
  {
    title: 'Registre o que entra e o que sai',
    description:
      'Informe a descrição, o valor, a data e uma das 10 categorias, como Alimentação, Transporte ou Lazer.',
  },
  {
    title: 'Veja para onde o dinheiro vai',
    description:
      'O painel atualiza o saldo, compara receitas e despesas mês a mês e calcula sua taxa de economia.',
  },
  {
    title: 'Receba sugestões da IA',
    description:
      'Se você permitir, a IA analisa seus totais, aponta gastos que merecem atenção e sugere o que fazer com o que sobrou.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="mx-auto max-w-[1376px] px-4 py-20 lg:px-12 lg:py-32">
      <h2 className="max-w-[11em] font-display text-[clamp(42px,6vw,96px)] leading-[1.06] tracking-[-0.02em] text-title">
        <span data-reveal-title className="block">
          Do primeiro registro ao primeiro insight
        </span>
      </h2>
      <p className="mt-6 text-muted">Sem planilha e sem conectar sua conta bancária.</p>

      <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-24">
        <div
          data-reveal-photo
          className="relative h-[420px] overflow-hidden bg-night text-paper lg:sticky lg:top-[92px] lg:h-[calc(100svh-116px)] lg:min-h-[460px]"
        >
          <div data-photo-drift className="absolute inset-x-0 -inset-y-[10%]">
            <Photo
              id={PHOTOS.phone}
              alt="Homem de terno segura o celular diante dos prédios da cidade"
              sizes="(min-width: 1024px) 1000px, 700px"
              className="object-[62%_50%]"
            />
          </div>
          <p className="absolute inset-x-0 bottom-0 flex items-end gap-4 bg-gradient-to-t from-night to-transparent p-6 pt-24">
            <span className="font-display text-[130px] leading-[0.8] lg:text-[180px]">10</span>
            <span className="max-w-[150px] text-sm">
              categorias para organizar o que entra e sai
            </span>
          </p>
        </div>

        <div data-steps className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line" />
          <span
            data-steps-line
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-px origin-top bg-title"
          />
          <ol className="flex flex-col gap-20 pl-8 lg:gap-32 lg:py-16 lg:pl-12">
            {STEPS.map((step) => (
              <li key={step.title}>
                <h3 className="font-display text-[32px] leading-[1.1] text-title lg:text-[clamp(38px,3.4vw,52px)]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
