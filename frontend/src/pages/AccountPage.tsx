import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import CardPanel from '../components/CardPanel';
import HoldButton from '../components/HoldButton';
import LegalLinks from '../components/LegalLinks';
import Switch from '../components/Switch';
import TextField from '../components/TextField';
import { useAuth } from '../hooks/useAuth';
import { api } from '../services/api';
import { downloadJson } from '../utils/download';

function getMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Algo deu errado. Tente novamente.';
}

export default function AccountPage() {
  const { user, logout, setAiConsent } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState<'ai' | 'export' | 'delete' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const changeAiConsent = async (enabled: boolean) => {
    setBusy('ai');
    setError(null);
    try {
      await setAiConsent(enabled);
    } catch (err) {
      setError(getMessage(err));
    }
    setBusy(null);
  };

  const exportData = async () => {
    if (busy) return;
    setBusy('export');
    setError(null);
    try {
      downloadJson(await api.get<unknown>('/account/export'), 'mini-fintech-meus-dados.json');
    } catch (err) {
      setError(getMessage(err));
    }
    setBusy(null);
  };

  const deleteAccount = async () => {
    if (busy) return;
    if (!password) return setDeleteError('Digite sua senha para excluir a conta.');
    setBusy('delete');
    setDeleteError(null);
    try {
      await api.delete('/account', { data: { password } });
    } catch (err) {
      setDeleteError(getMessage(err));
      setBusy(null);
      return;
    }
    // Leave the protected page before logging out, or it would redirect without the message
    flushSync(() => navigate('/login', { replace: true, state: { accountDeleted: true } }));
    logout();
  };

  return (
    <AppLayout title="Conta e privacidade">
      {error && (
        <p role="alert" className="card p-4 text-expense">
          {error}
        </p>
      )}

      <div className="max-w-3xl divide-y divide-line border-y border-line">
        <section className="flex items-start justify-between gap-6 py-8">
          <div>
            <h2 id="ai-title" className="font-display text-[28px] leading-tight text-title">
              Insights com IA
            </h2>
            <p id="ai-description" className="mt-2 leading-relaxed text-muted">
              Permito enviar ao Gemini, do Google, os totais das minhas receitas, despesas e
              categorias para gerar sugestões. Meu e-mail e as descrições não são enviados. O Google
              pode usar esse conteúdo para melhorar os produtos dele, inclusive com revisão humana.
            </p>
          </div>
          <Switch
            checked={!!user?.aiConsent}
            disabled={busy === 'ai'}
            labelledBy="ai-title"
            describedBy="ai-description"
            onChange={changeAiConsent}
          />
        </section>

        <section className="flex flex-col gap-4 py-8">
          <h2 className="font-display text-[28px] leading-tight text-title">Cartão</h2>
          <div className="max-w-sm">
            <CardPanel />
          </div>
        </section>

        <section className="flex flex-col items-start gap-4 py-8">
          <div>
            <h2 className="font-display text-[28px] leading-tight text-title">Baixar meus dados</h2>
            <p className="mt-2 leading-relaxed text-muted">
              Um arquivo JSON com sua conta, suas permissões, os dias do cartão, as compras
              parceladas e todas as transações.
            </p>
          </div>
          <button
            type="button"
            onClick={exportData}
            aria-disabled={busy === 'export'}
            className="btn-primary"
          >
            {busy === 'export' ? 'Preparando…' : 'Baixar dados'}
          </button>
        </section>

        <section className="flex flex-col items-start gap-4 py-8">
          <div>
            <h2 className="font-display text-[28px] leading-tight text-title">Excluir conta</h2>
            <p className="mt-2 leading-relaxed text-muted">
              Apaga sua conta, os dias do cartão e todas as transações. Não dá para desfazer. Digite
              sua senha e segure o botão para confirmar.
            </p>
          </div>
          <div className="w-full max-w-sm">
            <TextField
              label="Senha atual"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={deleteError}
            />
          </div>
          <HoldButton
            label={busy === 'delete' ? 'Excluindo…' : 'Segure para excluir a conta'}
            description="Excluir minha conta e todos os dados"
            onConfirm={deleteAccount}
          />
        </section>
      </div>

      <LegalLinks className="text-muted" />
    </AppLayout>
  );
}
