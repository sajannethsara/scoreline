import { describe, expect, it } from '@jest/globals';

import { loginSchema, registerSchema } from '../schemas';

const firstError = (result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }, field: string) =>
  result.error?.issues.find((i) => i.path[0] === field)?.message;

describe('loginSchema', () => {
  it('accepts the DummyJSON demo credentials', () => {
    expect(loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' }).success).toBe(true);
  });

  it('requires a username and password with clear messages', () => {
    const result = loginSchema.safeParse({ username: '', password: '' });
    expect(result.success).toBe(false);
    expect(firstError(result, 'username')).toBe('Username is required');
    expect(firstError(result, 'password')).toBe('Password is required');
  });

  it('trims whitespace before checking username length', () => {
    const result = loginSchema.safeParse({ username: '  ab  ', password: 'secret1' });
    expect(firstError(result, 'username')).toBe('Username must be at least 3 characters');
  });
});

describe('registerSchema', () => {
  const valid = {
    firstName: 'Sajan',
    lastName: 'Perera',
    username: 'sajan_p',
    email: 'sajan@example.com',
    password: 'goal2026',
    confirmPassword: 'goal2026',
  };

  it('accepts a valid registration', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = registerSchema.safeParse({ ...valid, email: 'not-an-email' });
    expect(firstError(result, 'email')).toBe('Enter a valid email address');
  });

  it('requires the password to contain a number', () => {
    const result = registerSchema.safeParse({ ...valid, password: 'onlyletters', confirmPassword: 'onlyletters' });
    expect(firstError(result, 'password')).toBe('Password must contain a number');
  });

  it('reports mismatched passwords on the confirm field', () => {
    const result = registerSchema.safeParse({ ...valid, confirmPassword: 'different1' });
    expect(firstError(result, 'confirmPassword')).toBe('Passwords do not match');
  });
});
