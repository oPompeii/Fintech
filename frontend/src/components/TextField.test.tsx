import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import TextField from './TextField';

afterEach(cleanup);

describe('TextField', () => {
  it('shows and hides the password without submitting the form', () => {
    let submits = 0;
    render(
      <form onSubmit={() => submits++}>
        <TextField label="Senha" type="password" defaultValue="segredo123" />
      </form>
    );
    const input = screen.getByLabelText<HTMLInputElement>('Senha');
    expect(input.type).toBe('password');

    fireEvent.click(screen.getByRole('button', { name: 'Mostrar senha' }));
    expect(input.type).toBe('text');
    expect(input.value).toBe('segredo123');

    fireEvent.click(screen.getByRole('button', { name: 'Ocultar senha' }));
    expect(input.type).toBe('password');
    expect(submits).toBe(0);
  });

  it('has no eye in other fields', () => {
    render(<TextField label="E-mail" type="email" />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
