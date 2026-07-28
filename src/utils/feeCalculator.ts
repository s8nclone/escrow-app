import { CalculateFeeResult, FeeArrangement, FeeSplit } from '@/types';

export const ENTERPRISE_THRESHOLD = 50000000; // ₦50,000,000
export const STANDARD_TIER_LIMIT = 1000000;  // ₦1,000,000

export function getFeePercentages(arrangement: FeeArrangement, customSplit?: FeeSplit): FeeSplit {
  switch (arrangement) {
    case 'buyer_pays':
      return { buyerPercent: 100, sellerPercent: 0 };
    case 'seller_pays':
      return { buyerPercent: 0, sellerPercent: 100 };
    case 'shared':
      return { buyerPercent: 50, sellerPercent: 50 };
    case 'custom':
      if (customSplit) {
        return {
          buyerPercent: Math.max(0, Math.min(100, customSplit.buyerPercent)),
          sellerPercent: Math.max(0, Math.min(100, customSplit.sellerPercent)),
        };
      }
      return { buyerPercent: 50, sellerPercent: 50 };
    default:
      return { buyerPercent: 100, sellerPercent: 0 };
  }
}

export function calculateEscrowFee(
  amount: number,
  arrangement: FeeArrangement = 'buyer_pays',
  customSplit?: FeeSplit
): CalculateFeeResult {
  const safeAmount = Math.max(0, isNaN(amount) ? 0 : amount);
  
  if (safeAmount >= ENTERPRISE_THRESHOLD) {
    const split = getFeePercentages(arrangement, customSplit);
    return {
      amount: safeAmount,
      rate: 0,
      tier: 'enterprise',
      totalFee: 0,
      buyerFee: 0,
      sellerFee: 0,
      buyerTotal: safeAmount,
      sellerReceives: safeAmount,
      isEnterprise: true,
    };
  }

  let rate = 0.015; // 1.5%
  let tier: 'standard' | 'premium' = 'standard';

  if (safeAmount > STANDARD_TIER_LIMIT) {
    rate = 0.01; // 1.0%
    tier = 'premium';
  }

  const totalFee = Math.round(safeAmount * rate);
  const split = getFeePercentages(arrangement, customSplit);
  
  const buyerFee = Math.round((totalFee * split.buyerPercent) / 100);
  const sellerFee = totalFee - buyerFee; // Ensures exact sum without rounding loss
  
  const buyerTotal = safeAmount + buyerFee;
  const sellerReceives = safeAmount - sellerFee;

  return {
    amount: safeAmount,
    rate,
    tier,
    totalFee,
    buyerFee,
    sellerFee,
    buyerTotal,
    sellerReceives,
    isEnterprise: false,
  };
}
