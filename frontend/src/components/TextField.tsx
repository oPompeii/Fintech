import { forwardRef, useId, type InputHTMLAttributes } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, className = '', ...props },
  ref
) {
  const id = useId();

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input
        {...props}
        ref={ref}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`input ${error ? 'border-expense' : ''} ${className}`}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-expense">
          {error}
        </p>
      )}
    </div>
  );
});

export default TextField;
