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
      'Com base nos seus totais, a IA aponta gastos que merecem atenção e sugere o que fazer com o que sobrou.',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="mx-auto grid max-w-[1216px] gap-8 px-4 py-12 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8 lg:py-24"
    >
      <div className="lg:sticky lg:top-12 lg:self-start">
        <h2 className="overflow-hidden pb-1 text-[28px] font-bold leading-tight text-title lg:text-4xl">
          <span data-reveal-title className="block">
            Do primeiro registro ao primeiro insight
          </span>
        </h2>
        <p data-reveal className="mt-4 leading-relaxed text-muted lg:text-[17px]">
          Quatro passos, sem planilha e sem conectar sua conta bancária.
        </p>
      </div>

      <div data-steps className="relative">
        <span aria-hidden="true" className="absolute bottom-0 left-[21px] top-0 w-0.5 bg-line" />
        <span
          data-steps-line
          aria-hidden="true"
          className="absolute bottom-0 left-[21px] top-0 w-0.5 origin-top bg-accent"
        />
        <ol className="flex flex-col gap-12">
          {STEPS.map((step, index) => (
            <li key={step.title} data-step className="relative flex gap-6">
              <span
                data-step-number
                aria-hidden="true"
                className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-button font-mono font-semibold text-button-text"
              >
                {index + 1}
              </span>
              <div data-step-content className="pt-2">
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
