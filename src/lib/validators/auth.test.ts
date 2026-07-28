import { describe, it, expect } from 'vitest';
import { signupSchema, loginSchema, resetPasswordSchema } from './auth';

describe('Auth Validators Unit Tests', () => {
  it('validates successful signup data', () => {
    const validData = {
      name: 'Alex Morgan',
      email: 'alex@example.com',
      password: 'Password123!',
      terms: true as const,
    };
    const result = signupSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('fails signup validation if password is missing uppercase or number', () => {
    const invalidData = {
      name: 'Alex',
      email: 'alex@example.com',
      password: 'weakpassword',
      terms: true as const,
    };
    const result = signupSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('fails signup validation if terms are not accepted', () => {
    const invalidData = {
      name: 'Alex',
      email: 'alex@example.com',
      password: 'Password123!',
      terms: false as any,
    };
    const result = signupSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('validates password reset match', () => {
    const validReset = {
      password: 'NewPassword123!',
      confirmPassword: 'NewPassword123!',
    };
    expect(resetPasswordSchema.safeParse(validReset).success).toBe(true);

    const mismatchReset = {
      password: 'NewPassword123!',
      confirmPassword: 'DifferentPassword123!',
    };
    expect(resetPasswordSchema.safeParse(mismatchReset).success).toBe(false);
  });
});
