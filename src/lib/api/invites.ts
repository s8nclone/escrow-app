import { Transaction } from '@/types';
import { getStoredTransactions, saveStoredTransactions } from './transactions';
import { getStoredUser } from './auth';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const invitesApi = {
  async getInviteByToken(token: string): Promise<Transaction | null> {
    await delay(200);
    const txs = getStoredTransactions();
    return txs.find((t) => t.inviteToken === token) || null;
  },

  async acceptInvite(token: string): Promise<Transaction> {
    await delay(300);
    const txs = getStoredTransactions();
    const index = txs.findIndex((t) => t.inviteToken === token);
    if (index === -1) throw new Error('Invite not found or expired');

    const tx = txs[index];
    const user = getStoredUser();
    const now = new Date().toISOString();

    const updated: Transaction = {
      ...tx,
      counterpartyId: user.id,
      counterpartyName: user.name,
      counterpartyEmail: user.email,
      counterpartyVerified: user.kycStatus === 'verified',
      acceptedAt: now,
      updatedAt: now,
      timeline: tx.timeline.map((item) =>
        item.label.includes('Accepted') || item.label.includes('Counterparty')
          ? { ...item, completed: true, timestamp: now.replace('T', ' ').substring(0, 16) }
          : item
      ),
    };

    txs[index] = updated;
    saveStoredTransactions(txs);
    return updated;
  },
};
