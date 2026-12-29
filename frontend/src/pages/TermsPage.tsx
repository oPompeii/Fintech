import { Link } from 'react-router-dom';
import LegalLayout, { LegalSection } from '../components/LegalLayout';
import { CONTACT_URL } from '../utils/legal';

export default function TermsPage() {
  return (
    <LegalLayout
      title="Termos de Uso"
      intro="Estas são as regras para usar o Mini Fintech. Ao criar uma conta, você concorda com elas."
    >
      <LegalSection title="O que é o serviço">
        <p>
          O Mini Fintech é um projeto de portfólio para registrar receitas e despesas e ver resumos
          do seu dinheiro. Ele não é banco nem instituição financeira, não acessa sua conta bancária
          e não movimenta dinheiro.
        </p>
      </LegalSection>

      <LegalSection title="Preço">
        <p>O uso é gratuito. Não há planos pagos, taxas nem cobrança por cartão.</p>
      </LegalSection>

      <LegalSection title="Sua conta">
        <ul>
          <li>Você precisa ter 18 anos ou mais.</li>
          <li>Use um e-mail seu e mantenha a senha em segredo.</li>
          <li>
            Ainda não há recuperação de senha. Se você a perder, não conseguirá entrar na conta.
          </li>
          <li>
            Você pode excluir a conta quando quiser, em Conta e privacidade. A exclusão é
            definitiva.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Uso correto">
        <p>
          Não tente acessar dados de outras pessoas, sobrecarregar ou burlar a segurança do serviço,
          nem usá-lo para atividades ilegais. Contas que fizerem isso podem ser encerradas.
        </p>
      </LegalSection>

      <LegalSection title="Sugestões da IA">
        <p>
          Os insights são gerados automaticamente e podem estar errados. Eles não são recomendação
          de investimento nem substituem um profissional. As decisões financeiras são suas.
        </p>
      </LegalSection>

      <LegalSection title="Disponibilidade">
        <p>
          Por ser uma demonstração, o serviço pode ter falhas, mudar ou sair do ar. Guarde uma cópia
          do que for importante, usando a opção de baixar seus dados. Nada nestes termos limita
          direitos que a lei garante a você.
        </p>
      </LegalSection>

      <LegalSection title="Seus dados">
        <p>
          O tratamento dos seus dados está explicado na{' '}
          <Link to="/privacidade">Política de Privacidade</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Mudanças, lei e contato">
        <p>
          Se estes termos mudarem, atualizaremos a data no topo. Eles seguem as leis do Brasil. Para
          dúvidas,{' '}
          <a href={CONTACT_URL} target="_blank" rel="noreferrer">
            abra um chamado no GitHub
          </a>
          , sem incluir dados pessoais, porque os chamados são públicos.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
