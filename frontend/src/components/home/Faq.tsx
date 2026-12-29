import { Plus } from 'lucide-react';

const QUESTIONS = [
  {
    question: 'É gratuito?',
    answer: 'Sim. O Mini Fintech é um projeto de portfólio e não tem planos pagos.',
  },
  {
    question: 'Preciso conectar minha conta bancária?',
    answer:
      'Não. Você registra as transações manualmente, e o app não acessa seu banco nem movimenta dinheiro.',
  },
  {
    question: 'O que a IA recebe sobre mim?',
    answer:
      'Nada, até você permitir em Conta e privacidade. Com a permissão, o Gemini, do Google, recebe os totais de receitas e despesas, a quantidade de transações e o total por categoria. Seu e-mail e as descrições não são enviados nessa análise, e você pode desligar quando quiser.',
  },
  {
    question: 'As sugestões valem como consultoria financeira?',
    answer:
      'Não. Elas são geradas automaticamente e podem errar. Use como ponto de partida, não como recomendação de investimento.',
  },
  {
    question: 'Funciona no celular?',
    answer:
      'Sim, direto no navegador, sem instalar nada. Você também pode alternar entre o tema claro e o escuro.',
  },
  {
    question: 'Posso apagar meus dados?',
    answer:
      'Sim. Em Conta e privacidade você baixa seus dados e exclui a conta, junto com todas as transações.',
  },
  {
    question: 'O que ainda não está pronto?',
    answer:
      'Ainda não é possível recuperar a senha nem editar uma transação. Para corrigir uma transação, exclua e registre de novo.',
  },
];

export default function Faq() {
  return (
    <section id="duvidas" data-theme="light" className="bg-bg text-ink">
      <div className="mx-auto grid max-w-[1376px] gap-10 px-4 py-20 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-12 lg:py-32">
        <h2 className="font-display text-[clamp(42px,5vw,80px)] leading-[1.06] tracking-[-0.02em] text-title lg:sticky lg:top-28 lg:self-start">
          <span data-reveal-title className="block">
            Dúvidas frequentes
          </span>
        </h2>
        <div className="border-b border-line">
          {QUESTIONS.map(({ question, answer }) => (
            <details key={question} className="group border-t border-line">
              <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <Plus
                  size={20}
                  aria-hidden="true"
                  className="flex-none text-accent transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="faq-answer max-w-2xl pb-6 leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
