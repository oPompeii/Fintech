import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';

function rejectWith(status: number, data: unknown) {
  axios.defaults.adapter = async (config: InternalAxiosRequestConfig) => {
    const response = { status, data, config, headers: {}, statusText: '' };
    throw new AxiosError('Request failed', undefined, config, null, response);
  };
}

async function loadApi() {
  vi.resetModules();
  return import('./api');
}

describe('api client errors', () => {
  beforeEach(() => {
    sessionStorage.clear();
    // jsdom does not implement navigation and only logs when it is attempted
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  it('rejects with an Error that carries the server message', async () => {
    rejectWith(400, { error: 'Valor deve ser maior que 0', code: 'VALIDATION_ERROR' });
    const { api, ApiError } = await loadApi();

    const error = await api.post('/transactions', {}).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ message: 'Valor deve ser maior que 0', status: 400 });
  });

  it('does not treat a wrong password as an expired session', async () => {
    sessionStorage.setItem('token', 'still-here');
    rejectWith(401, { error: 'Email ou senha incorretos', code: 'AUTHENTICATION_ERROR' });
    const { api } = await loadApi();

    await expect(api.post('/auth/login', {})).rejects.toThrow('Email ou senha incorretos');
    expect(sessionStorage.getItem('token')).toBe('still-here');
  });

  it('clears the session when a protected route answers 401', async () => {
    sessionStorage.setItem('token', 'expired');
    rejectWith(401, { error: 'Token inválido ou expirado' });
    const { api } = await loadApi();

    await expect(api.get('/transactions')).rejects.toThrow('Token inválido ou expirado');
    expect(sessionStorage.getItem('token')).toBeNull();
  });
});
