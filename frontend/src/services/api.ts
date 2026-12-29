import axios, { AxiosInstance, AxiosError } from 'axios';
import type { ApiErrorBody, ApiResponse } from '../types';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, unknown>;
  data?: unknown;
}

class ApiClient {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = import.meta.env.VITE_API_URL) {
    this.baseURL = baseURL || 'http://localhost:5000';
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
    });

    // Interceptor para adicionar token
    this.client.interceptors.request.use((config) => {
      const token = sessionStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Interceptor para erros
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiErrorBody>) => {
        // On login, 401 means wrong credentials, not an expired session
        const isLogin = error.config?.url === '/auth/login';
        if (error.response?.status === 401 && !isLogin) {
          sessionStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    data?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    try {
      const response = await this.client.request<ApiResponse<T>>({
        method,
        url,
        data,
        ...options,
      });
      return response.data.data as T;
    } catch (error) {
      if (axios.isAxiosError<ApiErrorBody>(error)) {
        if (!error.response) {
          throw new Error('Não foi possível conectar ao servidor. Tente novamente em instantes.');
        }
        const { status, data: body } = error.response;
        throw new ApiError(body?.error || 'Erro inesperado no servidor', status, body?.code);
      }
      throw error;
    }
  }

  get<T>(url: string, options?: RequestOptions) {
    return this.request<T>('GET', url, undefined, options);
  }

  post<T>(url: string, data: unknown, options?: RequestOptions) {
    return this.request<T>('POST', url, data, options);
  }

  put<T>(url: string, data: unknown, options?: RequestOptions) {
    return this.request<T>('PUT', url, data, options);
  }

  delete<T>(url: string, options?: RequestOptions) {
    return this.request<T>('DELETE', url, undefined, options);
  }
}

export const api = new ApiClient();
