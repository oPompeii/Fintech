import { useRef } from 'react';
import LegalLinks from '../components/LegalLinks';
import Faq from '../components/home/Faq';
import HowItWorks from '../components/home/HowItWorks';
import Features from '../components/home/Features';
import FinalCall from '../components/home/FinalCall';
import Hero from '../components/home/Hero';
import ProductDemo from '../components/home/ProductDemo';
import SiteHeader from '../components/home/SiteHeader';
import TrustSection from '../components/home/TrustSection';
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
      'Os insights ficam desligados até você permitir. Só então os totais das suas transações vão para o Gemini, do Google.',
  },
  {
    title: 'Controle dos seus dados',
    description: 'Baixe tudo o que guardamos ou exclua sua conta pelo próprio app.',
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
      <SiteHeader links={NAV_LINKS} />
      <Hero />

      <main>
        <ProductDemo />
        <Features />
        <HowItWorks />
        <TrustSection security={SECURITY} stack={STACK} repoUrl={REPO_URL} />
        <Faq />

        <FinalCall />
      </main>

      <footer id="contato" className="overflow-hidden bg-night text-paper">
        <div className="mx-auto flex max-w-[1376px] flex-col gap-4 px-4 pt-14 text-sm lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center text-lg font-semibold underline underline-offset-[6px]"
          >
            Fale comigo pelo GitHub
          </a>
          <LegalLinks className="text-paper/70" />
          <p className="text-paper/70">
            © {new Date().getFullYear()} Mini Fintech. Projeto de portfólio. Fotos: Unsplash.
          </p>
        </div>
        <p
          aria-hidden="true"
          className="mt-10 select-none whitespace-nowrap text-center font-display text-[16.5vw] leading-[0.95] tracking-[-0.03em] text-paper/10"
        >
          Mini Fintech
        </p>
      </footer>
    </div>
  );
}
