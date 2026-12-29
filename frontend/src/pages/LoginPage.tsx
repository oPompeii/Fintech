import { useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import ProgressButton from '../components/ProgressButton';
import TextField from '../components/TextField';
import { useAuth } from '../hooks/useAuth';
import { getEmailError, getPasswordError } from '../utils/validation';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const accountDeleted = !!useLocation().state?.accountDeleted;
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string | null; password?: string | null }>({});
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(
    accountDeleted ? { text: 'Sua conta e seus dados foram excluídos.', isError: false } : null
  );
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setMessage(null);

    const nextErrors = { email: getEmailError(email), password: getPasswordError(password) };
    setErrors(nextErrors);
    if (nextErrors.email) return emailRef.current?.focus();
    if (nextErrors.password) return passwordRef.current?.focus();

    setBusy(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      const text = err instanceof Error ? err.message : 'Erro ao fazer login';
      setMessage({ text, isError: true });
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      panelSide="left"
      headline="Clareza total sobre o seu patrimônio."
      description="Uma visão consolidada de saldo, receitas e despesas, pensada para quem trata dinheiro com seriedade."
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <h1 className="font-display text-[40px] leading-tight text-title">Entrar</h1>
        <p className="mb-2 text-muted">Acesse sua conta Mini Fintech.</p>

        <TextField
          ref={emailRef}
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <TextField
          ref={passwordRef}
          label="Senha"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="Mínimo de 6 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        <div className="flex justify-between gap-4 text-[15px]">
          <button
            type="button"
            className="link-button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? 'Ocultar senha' : 'Mostrar senha'}
          </button>
          <button
            type="button"
            className="link-button"
            onClick={() =>
              setMessage({
                text: 'A recuperação de senha ainda não está disponível.',
                isError: false,
              })
            }
          >
            Esqueci minha senha
          </button>
        </div>

        <div role="alert" className={`text-sm ${message?.isError ? 'text-expense' : 'text-muted'}`}>
          {message?.text}
        </div>

        <ProgressButton busy={busy} label="Entrar" busyLabel="Entrando…" />

        <p className="text-sm">
          Não tem uma conta?{' '}
          <Link
            to="/register"
            className="inline-flex min-h-[44px] items-center px-1 font-bold text-accent"
          >
            Criar conta
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
