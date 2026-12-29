import { Eye, EyeOff } from 'lucide-react';
import { forwardRef, useId, useState, type InputHTMLAttributes } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, type, className = '', ...props },
  ref
) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const Icon = visible ? EyeOff : Eye;

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          ref={ref}
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`input ${isPassword ? 'pr-12' : ''} ${error ? 'border-expense' : ''} ${className}`}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
            // Keeps the cursor in the field when the eye is clicked
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setVisible(!visible)}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-lg text-muted hover:text-ink"
          >
            <Icon size={20} aria-hidden="true" />
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm text-expense">
          {error}
        </p>
      )}
    </div>
  );
});

export default TextField;
