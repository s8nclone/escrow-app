import { describe, it, expect, beforeEach } from 'vitest';
import { transactionsApi } from './transactions';
import { saveStoredUser } from './auth';
import { initialMockUser } from './mockData';

describe('Contextual Verification Gating Integration Tests', () => {
  beforeEach(() => {
    // Reset stored user to unverified
    saveStoredUser({
      ...initialMockUser,
      kycStatus: 'unverified',
    });
  });

  it('blocks link generation for unverified initiator', async () => {
    const newTxData = {
      title: 'Test Escrow Agreement',
      description: 'Testing link generation gating rule for unverified initiator',
      category: 'Electronics',
      initiatorRole: 'buyer' as const,
      counterpartyEmail: 'seller@example.com',
      counterpartyName: 'Seller Name',
      amount: 50000,
      feeArrangement: 'buyer_pays' as const,
    };

    await expect(transactionsApi.createTransaction(newTxData)).rejects.toThrow(
      'VERIFICATION_REQUIRED'
    );
  });

  it('allows link generation once initiator completes identity verification', async () => {
    // Simulate completing verification
    saveStoredUser({
      ...initialMockUser,
      kycStatus: 'verified',
    });

    const newTxData = {
      title: 'Verified Escrow Agreement',
      description: 'Testing link generation for verified initiator',
      category: 'Electronics',
      initiatorRole: 'buyer' as const,
      counterpartyEmail: 'seller@example.com',
      counterpartyName: 'Seller Name',
      amount: 100000,
      feeArrangement: 'shared' as const,
    };

    const createdTx = await transactionsApi.createTransaction(newTxData);
    expect(createdTx).toBeDefined();
    expect(createdTx.inviteToken).toContain('inv-');
    expect(createdTx.status).toBe('pending');
  });

  it('blocks fund release for unverified payee', async () => {
    // Set user as unverified payee
    saveStoredUser({
      ...initialMockUser,
      email: 'techstore@gadgets.ng',
      kycStatus: 'unverified',
    });

    await expect(transactionsApi.releaseFunds('tx-8091')).rejects.toThrow(
      'PAYEE_VERIFICATION_REQUIRED'
    );
  });
});
