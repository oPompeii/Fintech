import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Brand from '../components/Brand';
import HeroImage from '../components/HeroImage';
import Faq from '../components/home/Faq';
import HowItWorks from '../components/home/HowItWorks';
import InfoSection from '../components/home/InfoSection';
import ProductDemo from '../components/home/ProductDemo';
import ThemeToggle from '../components/ThemeToggle';
import { useHomeMotion } from '../hooks/useHomeMotion';

const CONTACT_URL = 'https://github.com/oPompeii';
const REPO_URL = 'https://github.com/oPompeii/Fintech';

const NAV_LINKS = [
  { href: '#recursos', label: 'Recursos' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#seguranca', label: 'Segurança' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
];

const FEATURES = [
  {
    title: 'Controle total das finanças',
    description:
      'Registre receitas e despesas em segundos e acompanhe seu saldo sempre atualizado.',
  },
  {
    title: 'Gráficos por categoria',
    description:
      'Visualize para onde seu dinheiro está indo com gráficos claros e organizados por categoria.',
  },
  {
    title: 'Insights inteligentes',
    description: 'Receba recomendações geradas por IA a partir das suas receitas e despesas.',
  },
  {
    title: 'Histórico completo',
    description:
      'Consulte facilmente todas as suas transações passadas com busca e filtros simples.',
  },
  {
    title: 'Taxa de economia',
    description:
      'Descubra quanto da sua receita sobra depois das despesas, em porcentagem e sem fazer conta.',
  },
  {
    title: 'Computador e celular',
    description: 'O mesmo painel se adapta à tela que você tiver em mãos, em tema claro ou escuro.',
  },
];

// Only what the project really does today
const SECURITY = [
  {
    title: 'Senha protegida',
    description: 'Sua senha é guardada como hash bcrypt, nunca em texto puro.',
  },
  {
    title: 'Dados separados por conta',
    description: 'Cada pessoa acessa apenas as próprias transações.',
  },
  {
    title: 'Uso de IA',
    description:
      'Para gerar os insights, os totais das suas transações são enviados ao Gemini, do Google.',
  },
  {
    title: 'Sessão só na aba',
    description: 'Seu acesso fica guardado apenas na aba aberta e termina quando você a fecha.',
  },
];

const STACK = [
  {
    title: 'Interface',
    description:
      'React e TypeScript, com Tailwind no visual, Recharts nos gráficos e GSAP na animação.',
  },
  {
    title: 'API',
    description:
      'Node e Express em TypeScript, com autenticação por JWT e transações validadas com Zod.',
  },
  {
    title: 'Banco de dados',
    description: 'PostgreSQL, acessado pelo Prisma, com migrações versionadas no repositório.',
  },
  {
    title: 'Inteligência artificial',
    description:
      'Gemini, do Google, gera os insights. Se ele falhar, o restante do painel continua funcionando.',
  },
];

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useHomeMotion(pageRef);

  return (
    <div ref={pageRef} className="overflow-x-clip">
      <section
        data-hero
        className="relative flex min-h-[760px] flex-col justify-between overflow-hidden bg-night text-paper lg:justify-start"
      >
        {/* Photo: top of the screen on mobile, left 68% on desktop */}
        <div
          data-hero-photo
          className="absolute inset-x-0 top-0 h-[460px] overflow-hidden lg:right-auto lg:top-1/2 lg:-mt-[19.05vw] lg:aspect-[612/343] lg:h-auto lg:w-[68%]"
        >
          <div data-hero-scroll className="absolute inset-0">
            <div data-hero-parallax className="absolute -inset-3">
              <HeroImage />
            </div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,.85),rgba(0,0,0,.1)_28%,rgba(0,0,0,.2)_60%,#000000)] lg:bg-[linear-gradient(90deg,transparent_62%,#000000),linear-gradient(#000000,transparent_22%,transparent_72%,#000000)]" />
        </div>

        <header className="relative mx-auto flex w-full max-w-[1216px] items-center justify-between gap-2 px-4 py-4 lg:px-8 lg:py-6">
          <Brand />
          <nav aria-label="Principal" className="hidden items-center gap-7 text-[15px] lg:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <a key={href} href={href} className="flex min-h-[44px] items-center">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 lg:gap-3">
            <ThemeToggle />
            <Link
              to="/login"
              className="btn min-h-[44px] flex-none bg-gold px-4 text-[15px] text-deep lg:px-6"
            >
              Entrar
            </Link>
          </div>
        </header>

        <div className="relative mx-auto flex w-full max-w-[1216px] items-center px-4 pb-8 lg:flex-1 lg:justify-end lg:px-8 lg:pb-24 lg:pt-12">
          <div className="flex w-full flex-col gap-4 lg:max-w-[500px] lg:gap-8">
            <h1 className="overflow-hidden pb-2 text-[40px] font-bold leading-[1.12] tracking-tight lg:text-[56px]">
              <span data-hero-title className="block">
                Uma visão precisa do seu dinheiro.
              </span>
            </h1>
            <p data-hero-item className="text-[17px] leading-relaxed lg:text-[19px]">
              Saldo, receitas e despesas em um único painel.
            </p>
            <div
              data-hero-item
              className="flex flex-col gap-2 font-semibold lg:flex-row lg:items-center lg:gap-8"
            >
              <Link to="/register" className="btn min-h-[56px] bg-gold px-8 text-deep">
                Criar conta
              </Link>
              <Link
                to="/login"
                className="inline-flex min-h-[44px] items-center justify-center underline underline-offset-[6px]"
              >
                Já tenho conta
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main>
        <ProductDemo />
        <InfoSection
          id="recursos"
          title="Tudo o que você precisa para controlar seu dinheiro"
          description="Ferramentas simples para acompanhar o dia a dia, sem termos difíceis."
          items={FEATURES}
        />
        <HowItWorks />
        <InfoSection
          id="seguranca"
          title="Como seus dados são tratados"
          description="Mini Fintech é um projeto de portfólio. Prefira dados fictícios ao testar."
          items={SECURITY}
        />
        <InfoSection
          id="projeto"
          title="Por trás do projeto"
          description="O código é aberto. Veja como cada parte foi construída."
          items={STACK}
        >
          <a
            data-reveal
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center font-semibold text-accent underline underline-offset-4"
          >
            Ver código no GitHub
          </a>
        </InfoSection>
        <Faq />

        <section className="mx-auto max-w-[1216px] px-4 py-12 lg:px-8 lg:py-24">
          <div
            data-reveal
            className="flex flex-col gap-6 rounded-xl bg-cta px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:p-12"
          >
            <div className="flex flex-col gap-3">
              <h2 className="text-[26px] font-bold leading-tight lg:text-[32px]">
                Pronto para assumir o controle das suas finanças?
              </h2>
              <p className="leading-relaxed">Crie sua conta gratuita em poucos segundos.</p>
            </div>
            <Link to="/register" className="btn-primary flex-none">
              Criar conta gratuita
            </Link>
          </div>
        </section>
      </main>

      <footer
        id="contato"
        className="flex flex-col items-center gap-2 border-t border-line px-4 py-8 text-center text-sm text-muted"
      >
        <a
          href={CONTACT_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center font-semibold text-accent underline underline-offset-4"
        >
          Fale comigo pelo GitHub
        </a>
        <p>© {new Date().getFullYear()} Mini Fintech. Projeto de portfólio.</p>
      </footer>
    </div>
  );
}
