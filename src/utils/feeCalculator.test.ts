import { describe, it, expect } from 'vitest';
import { calculateEscrowFee, getFeePercentages, ENTERPRISE_THRESHOLD } from './feeCalculator';

describe('Fee Calculator Unit Tests', () => {
  it('calculates 1.5% standard tier fee for amounts <= ₦1,000,000', () => {
    const res = calculateEscrowFee(500000, 'buyer_pays');
    expect(res.tier).toBe('standard');
    expect(res.rate).toBe(0.015);
    expect(res.totalFee).toBe(7500);
    expect(res.buyerFee).toBe(7500);
    expect(res.sellerFee).toBe(0);
    expect(res.buyerTotal).toBe(507500);
    expect(res.sellerReceives).toBe(500000);
    expect(res.isEnterprise).toBe(false);
  });

  it('calculates 1.0% premium tier fee for amounts > ₦1,000,000', () => {
    const res = calculateEscrowFee(5000000, 'shared');
    expect(res.tier).toBe('premium');
    expect(res.rate).toBe(0.01);
    expect(res.totalFee).toBe(50000);
    expect(res.buyerFee).toBe(25000);
    expect(res.sellerFee).toBe(25000);
    expect(res.buyerTotal).toBe(5025000);
    expect(res.sellerReceives).toBe(4975000);
  });

  it('correctly handles custom fee split percentages', () => {
    const res = calculateEscrowFee(1000000, 'custom', { buyerPercent: 70, sellerPercent: 30 });
    expect(res.totalFee).toBe(15000);
    expect(res.buyerFee).toBe(10500);
    expect(res.sellerFee).toBe(4500);
    expect(res.buyerTotal).toBe(1010500);
    expect(res.sellerReceives).toBe(995500);
  });

  it('flags enterprise tier for amounts >= ₦50,000,000', () => {
    const res = calculateEscrowFee(ENTERPRISE_THRESHOLD, 'buyer_pays');
    expect(res.tier).toBe('enterprise');
    expect(res.isEnterprise).toBe(true);
    expect(res.totalFee).toBe(0);
  });
});
