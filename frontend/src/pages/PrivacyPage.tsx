import { Link } from 'react-router-dom';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { CONTACT_URL } from '../utils/legal';

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Política de Privacidade"
      intro="O Mini Fintech guarda só o necessário para funcionar. Não vendemos dados, não exibimos anúncios e não rastreamos sua navegação."
    >
      <LegalSection title="Quem cuida dos seus dados">
        <p>
          O Mini Fintech é um projeto pessoal de portfólio, gratuito, mantido por oPompeii no
          GitHub, que decide como os dados são usados (o controlador, segundo a LGPD). Como é um
          projeto de demonstração, prefira usar dados fictícios.
        </p>
      </LegalSection>

      <LegalSection title="O que guardamos e por quê">
        <ul>
          <li>
            <strong>E-mail e senha</strong>, para criar e proteger sua conta. A senha é guardada
            apenas como hash bcrypt, nunca em texto puro.
          </li>
          <li>
            <strong>Transações que você registra</strong> (descrição, valor, tipo, categoria e
            data), para mostrar saldo, gráficos e histórico. Evite escrever dados sensíveis nas
            descrições.
          </li>
          <li>
            <strong>Dias de fechamento e de vencimento do cartão</strong>, se você informar, para
            calcular o melhor dia de compra. Não pedimos número, CVV, validade, limite nem banco.
          </li>
          <li>
            <strong>Compras parceladas que você registra</strong> (descrição, categoria, valor,
            número de parcelas e data), para lançar cada parcela na fatura certa.
          </li>
          <li>
            <strong>Data e versão do aceite dos Termos</strong> e a data em que você permitiu o uso
            da IA, para comprovar suas escolhas.
          </li>
          <li>
            <strong>Registros técnicos do servidor</strong> (horário, endereço acessado e erros),
            para manter o serviço funcionando e seguro. Os provedores de hospedagem também podem
            registrar seu endereço IP. Para bloquear tentativas repetidas de login, a API guarda IP
            e e-mail na memória por até 15 minutos.
          </li>
        </ul>
        <p>
          As bases legais são a execução do serviço que você pediu, o legítimo interesse em manter a
          segurança e, para a IA, o seu consentimento. Não pedimos CPF, número do cartão nem acesso
          ao seu banco.
        </p>
      </LegalSection>

      <LegalSection title="Uso de inteligência artificial">
        <p>
          Os insights são opcionais e ficam desligados até você permitir. Com a permissão, enviamos
          ao Gemini, do Google, os totais de receitas e despesas, o saldo, a quantidade de
          transações e o total por categoria. Seu e-mail e as descrições não são enviados nessa
          análise.
        </p>
        <p>
          Os dias do cartão não são enviados à IA: as datas são calculadas pela nossa API. As
          parcelas que já venceram entram nos totais de despesas.
        </p>
        <p>
          Se uma transação chegar à nossa API sem categoria, a descrição dela também é enviada para
          a IA sugerir uma. Pelo aplicativo isso não acontece, porque a categoria é obrigatória.
        </p>
        <p>
          Na modalidade gratuita do Gemini, o Google pode usar o conteúdo recebido para melhorar os
          próprios produtos, inclusive com leitura por revisores humanos. Veja os{' '}
          <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noreferrer">
            termos da API do Gemini
          </a>
          .
        </p>
        <p>
          Você pode desligar a IA quando quiser em Conta e privacidade. O envio para na hora, mas o
          que já foi enviado segue as regras do Google.
        </p>
      </LegalSection>

      <LegalSection title="Com quem compartilhamos">
        <ul>
          <li>
            <strong>Vercel</strong>, que hospeda o site.
          </li>
          <li>
            <strong>Render</strong>, que hospeda a API.
          </li>
          <li>
            <strong>Supabase</strong>, que hospeda o banco de dados.
          </li>
          <li>
            <strong>Google</strong>, apenas se você permitir o uso da IA.
          </li>
        </ul>
        <p>
          Esses serviços podem processar dados fora do Brasil. Também podemos fornecer dados quando
          a lei ou uma ordem judicial exigir.
        </p>
      </LegalSection>

      <LegalSection title="Cookies e armazenamento no navegador">
        <p>
          Não usamos cookies. Guardamos no seu navegador apenas cinco informações necessárias ao
          funcionamento:
        </p>
        <ul>
          <li>
            <strong>token</strong>: mantém você conectado e some quando a aba é fechada.
          </li>
          <li>
            <strong>mf-balloon</strong>: lembra que o assistente já abriu sozinho e também some com
            a aba.
          </li>
          <li>
            <strong>mf-chart-period</strong>: lembra se você prefere o gráfico diário, semanal ou
            mensal.
          </li>
          <li>
            <strong>mf-theme</strong>: lembra se você prefere o tema claro ou escuro.
          </li>
          <li>
            <strong>mf-storage-notice</strong>: lembra que você já viu o aviso sobre armazenamento.
          </li>
        </ul>
        <p>
          Os três últimos ficam até você limpar os dados do navegador. Se um dia usarmos cookies
          opcionais, vamos pedir sua permissão antes.
        </p>
      </LegalSection>

      <LegalSection title="Por quanto tempo guardamos">
        <p>
          Os dados da conta ficam guardados enquanto ela existir. Ao excluir a conta, o e-mail, a
          senha, as permissões, os dias do cartão e todas as transações são apagados do banco de
          dados na hora. Cópias de segurança e registros técnicos dos provedores podem levar mais
          tempo para expirar.
        </p>
      </LegalSection>

      <LegalSection title="Seus direitos">
        <p>
          A LGPD garante a você confirmar o uso dos dados, acessar, corrigir, levar para outro
          serviço, apagar, saber com quem foram compartilhados e retirar o consentimento. Em{' '}
          <Link to="/conta">Conta e privacidade</Link> você pode baixar seus dados, desligar a IA e
          excluir a conta sem precisar falar com ninguém.
        </p>
        <p>
          Para outros pedidos,{' '}
          <a href={CONTACT_URL} target="_blank" rel="noreferrer">
            abra um chamado no GitHub
          </a>
          . Os chamados são públicos, então não escreva seu e-mail, valores nem outros dados
          pessoais. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </LegalSection>

      <LegalSection title="Menores de idade">
        <p>
          O Mini Fintech é destinado a maiores de 18 anos. Se soubermos que uma conta pertence a um
          menor, ela será excluída.
        </p>
      </LegalSection>

      <LegalSection title="Mudanças nesta política">
        <p>
          Quando o texto mudar, atualizaremos a data no topo. Não vamos usar seus dados para um novo
          fim que dependa de consentimento sem pedir sua permissão antes.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
