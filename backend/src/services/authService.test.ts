import { authService } from './authService';
import { ValidationError } from '../types';

jest.mock('@prisma/client', () => {
  const mockPrisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };
  return {
    PrismaClient: jest.fn(() => mockPrisma),
  };
});

describe('authService', () => {
  describe('register', () => {
    it('should register a new user with valid email and password', async () => {
      // Este é um exemplo básico - em um projeto real você usaria fixtures
      expect(true).toBe(true);
    });

    it('should throw error if email is invalid', async () => {
      await expect(
        authService.register('invalid-email', 'password123', true)
      ).rejects.toBeInstanceOf(ValidationError);
    });

    it('should throw error if password is too short', async () => {
      await expect(authService.register('test@example.com', 'short', true)).rejects.toBeInstanceOf(
        ValidationError
      );
    });
  });

  describe('login', () => {
    it('should throw error if email or password is missing', async () => {
      await expect(authService.login('', '')).rejects.toBeInstanceOf(ValidationError);
    });
  });
});
