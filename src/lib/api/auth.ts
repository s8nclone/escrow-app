import { AuthSession, User } from '@/types';
import { LoginFormData, SignupFormData } from '@/lib/validators/auth';
import { initialMockUser } from './mockData';
import { TOKEN_KEY, REFRESH_TOKEN_KEY } from './client';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const USER_STORAGE_KEY = 'secure_escrow_mock_user';

export function getStoredUser(): User {
  if (typeof window === 'undefined') return initialMockUser;
  const stored = localStorage.getItem(USER_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // Fallback
    }
  }
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(initialMockUser));
  return initialMockUser;
}

export function saveStoredUser(user: User): User {
  if (typeof window !== 'undefined') {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  }
  return user;
}

export const authApi = {
  async signup(data: SignupFormData): Promise<AuthSession> {
    await delay(300);
    const user: User = {
      id: `usr-${Math.random().toString(36).substring(2, 7)}`,
      name: data.name,
      email: data.email,
      emailVerified: false,
      kycStatus: 'unverified',
      createdAt: new Date().toISOString(),
    };
    saveStoredUser(user);
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, `mock-access-token-${user.id}`);
      localStorage.setItem(REFRESH_TOKEN_KEY, `mock-refresh-token-${user.id}`);
    }
    return {
      user,
      accessToken: `mock-access-token-${user.id}`,
      refreshToken: `mock-refresh-token-${user.id}`,
    };
  },

  async login(data: LoginFormData): Promise<AuthSession> {
    await delay(300);
    let user = getStoredUser();
    if (user.email.toLowerCase() !== data.email.toLowerCase()) {
      user = {
        ...user,
        email: data.email,
        name: data.email.split('@')[0].replace('.', ' '),
      };
      saveStoredUser(user);
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, `mock-access-token-${user.id}`);
      localStorage.setItem(REFRESH_TOKEN_KEY, `mock-refresh-token-${user.id}`);
    }
    return {
      user,
      accessToken: `mock-access-token-${user.id}`,
      refreshToken: `mock-refresh-token-${user.id}`,
    };
  },

  async loginWithGoogle(): Promise<AuthSession> {
    await delay(400);
    const user: User = {
      id: 'usr-google-1',
      name: 'Google User',
      email: 'google.user@example.com',
      emailVerified: true,
      kycStatus: 'unverified',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      createdAt: new Date().toISOString(),
    };
    saveStoredUser(user);
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, `mock-access-token-${user.id}`);
      localStorage.setItem(REFRESH_TOKEN_KEY, `mock-refresh-token-${user.id}`);
    }
    return {
      user,
      accessToken: `mock-access-token-${user.id}`,
      refreshToken: `mock-refresh-token-${user.id}`,
    };
  },

  async getSession(): Promise<User | null> {
    await delay(150);
    if (typeof window === 'undefined') return initialMockUser;
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    return getStoredUser();
  },

  async logout(): Promise<void> {
    await delay(150);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    }
  },

  async requestPasswordReset(email: string): Promise<{ success: boolean; message: string }> {
    await delay(300);
    return {
      success: true,
      message: `Password reset link has been sent to ${email}`,
    };
  },

  async resetPassword(password: string): Promise<{ success: boolean; message: string }> {
    await delay(300);
    return {
      success: true,
      message: 'Your password has been successfully reset. You can now log in.',
    };
  },

  async updateUserRole(role: User['userRole']): Promise<User> {
    await delay(200);
    const user = getStoredUser();
    const updated = { ...user, userRole: role };
    return saveStoredUser(updated);
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    await delay(200);
    const user = getStoredUser();
    const updated = { ...user, ...data };
    return saveStoredUser(updated);
  },
};
