export function getEmailError(email: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? null
    : 'Digite um e-mail válido, como nome@exemplo.com.';
}

export function getPasswordError(password: string): string | null {
  return password.length >= 6 ? null : 'A senha precisa ter pelo menos 6 caracteres.';
}
