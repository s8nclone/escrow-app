import { Dispute, NotificationItem } from '@/types';
import { DisputeFormData } from '@/lib/validators/transaction';
import { initialMockDisputes, initialMockNotifications } from './mockData';
import { getStoredUser } from './auth';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));
const DISPUTES_KEY = 'secure_escrow_mock_disputes';
const NOTIFS_KEY = 'secure_escrow_mock_notifications';

export const disputesApi = {
  async getDisputes(): Promise<Dispute[]> {
    await delay(150);
    if (typeof window === 'undefined') return initialMockDisputes;
    const stored = localStorage.getItem(DISPUTES_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fallback
      }
    }
    localStorage.setItem(DISPUTES_KEY, JSON.stringify(initialMockDisputes));
    return initialMockDisputes;
  },

  async getDisputeById(id: string): Promise<Dispute | null> {
    await delay(150);
    const list = await this.getDisputes();
    return list.find((d) => d.id === id) || null;
  },

  async createDispute(txId: string, txTitle: string, amount: number, data: DisputeFormData): Promise<Dispute> {
    await delay(300);
    const user = getStoredUser();
    const now = new Date().toISOString();
    const newDispute: Dispute = {
      id: `disp-${Math.floor(100 + Math.random() * 900)}`,
      transactionId: txId,
      transactionTitle: txTitle,
      amount,
      raisedBy: user.id,
      raisedByName: user.name,
      reason: data.reason,
      description: data.description,
      status: 'open',
      evidenceFiles: (data.evidenceFiles || []).map((url, i) => ({
        id: `ev-${i + 1}`,
        name: `Evidence_Document_${i + 1}.pdf`,
        url,
      })),
      timeline: [
        { title: 'Dispute Raised', text: `${user.name} submitted dispute ticket.`, timestamp: now.replace('T', ' ').substring(0, 16) },
        { title: 'Case Opened', text: 'Escrow resolution team assigned for mediation.', timestamp: 'Just now' },
      ],
      createdAt: now,
    };

    const list = await this.getDisputes();
    const updatedList = [newDispute, ...list];
    if (typeof window !== 'undefined') {
      localStorage.setItem(DISPUTES_KEY, JSON.stringify(updatedList));
    }
    return newDispute;
  },
};

export const notificationsApi = {
  async getNotifications(): Promise<NotificationItem[]> {
    await delay(150);
    if (typeof window === 'undefined') return initialMockNotifications;
    const stored = localStorage.getItem(NOTIFS_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fallback
      }
    }
    localStorage.setItem(NOTIFS_KEY, JSON.stringify(initialMockNotifications));
    return initialMockNotifications;
  },

  async markAsRead(id: string): Promise<NotificationItem[]> {
    await delay(100);
    const list = await this.getNotifications();
    const updated = list.map((n) => (n.id === id ? { ...n, read: true } : n));
    if (typeof window !== 'undefined') {
      localStorage.setItem(NOTIFS_KEY, JSON.stringify(updated));
    }
    return updated;
  },

  async markAllAsRead(): Promise<NotificationItem[]> {
    await delay(100);
    const list = await this.getNotifications();
    const updated = list.map((n) => ({ ...n, read: true }));
    if (typeof window !== 'undefined') {
      localStorage.setItem(NOTIFS_KEY, JSON.stringify(updated));
    }
    return updated;
  },
};
