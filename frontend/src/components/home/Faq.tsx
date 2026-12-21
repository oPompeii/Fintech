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
      'Para gerar os insights, o Gemini, do Google, recebe os totais de receitas e despesas, a quantidade de transações e o total por categoria. Seu e-mail e as descrições não são enviados nessa análise.',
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
    question: 'O que ainda não está pronto?',
    answer:
      'Ainda não é possível recuperar a senha, editar uma transação ou excluir a conta pelo app. Para corrigir uma transação, exclua e registre de novo.',
  },
];

export default function Faq() {
  return (
    <section id="duvidas" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-[848px] px-4 py-12 lg:px-8 lg:py-24">
        <h2 className="mb-8 overflow-hidden pb-1 text-[28px] font-bold leading-tight text-title lg:text-4xl">
          <span data-reveal-title className="block">
            Dúvidas frequentes
          </span>
        </h2>
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} data-reveal className="group border-t border-line">
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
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
    </section>
  );
}
