import { useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import ProgressButton from '../components/ProgressButton';
import TextField from '../components/TextField';
import { useAuth } from '../hooks/useAuth';
import { getEmailError, getPasswordError } from '../utils/validation';

interface FieldErrors {
  email?: string | null;
  password?: string | null;
  confirmation?: string | null;
}

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmationRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setSubmitError(null);

    const nextErrors: FieldErrors = {
      email: getEmailError(email),
      password: getPasswordError(password),
      confirmation:
        password === confirmation
          ? null
          : 'As senhas não são iguais. Digite a mesma senha nos dois campos.',
    };
    setErrors(nextErrors);
    if (nextErrors.email) return emailRef.current?.focus();
    if (nextErrors.password) return passwordRef.current?.focus();
    if (nextErrors.confirmation) return confirmationRef.current?.focus();

    setBusy(true);
    try {
      await register(email, password);
      navigate('/dashboard');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Erro ao criar conta');
      setBusy(false);
    }
  };

  const passwordType = showPassword ? 'text' : 'password';

  return (
    <AuthLayout
      panelSide="right"
      headline="Construído para quem trata patrimônio como prioridade."
      description="Acompanhamento de saldo, categorias de gasto e taxa de economia, sem ruído e sem excesso."
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <h1 className="text-[28px] font-bold text-title">Criar conta</h1>
        <p className="mb-2 text-muted">Comece a organizar seu patrimônio em minutos.</p>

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
          type={passwordType}
          autoComplete="new-password"
          placeholder="Mínimo de 6 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <TextField
          ref={confirmationRef}
          label="Confirmar senha"
          type={passwordType}
          autoComplete="new-password"
          placeholder="Repita a senha"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          error={errors.confirmation}
        />

        <button
          type="button"
          className="link-button self-start text-[15px]"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? 'Ocultar senha' : 'Mostrar senha'}
        </button>

        <div role="alert" className="text-sm text-expense">
          {submitError}
        </div>

        <ProgressButton busy={busy} label="Criar conta" busyLabel="Criando conta…" />

        <p className="text-sm">
          Já tem uma conta?{' '}
          <Link
            to="/login"
            className="inline-flex min-h-[44px] items-center px-1 font-bold text-accent"
          >
            Entrar
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
