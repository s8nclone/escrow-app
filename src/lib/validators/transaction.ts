import { z } from 'zod';

export const newTransactionSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Please select a category'),
  initiatorRole: z.enum(['buyer', 'seller'], {
    message: 'Please select your role in this transaction',
  }),
  counterpartyEmail: z.email('Please enter a valid email address for the counterparty'),
  counterpartyName: z.string().optional(),
  amount: z.coerce.number().min(100, 'Minimum transaction amount is ₦100'),
  feeArrangement: z.enum(['buyer_pays', 'seller_pays', 'shared', 'custom']),
  customBuyerPercent: z.number().min(0).max(100).optional(),
  customSellerPercent: z.number().min(0).max(100).optional(),
});

export type NewTransactionFormDataOutput = z.output<typeof newTransactionSchema>;

export const disputeSchema = z.object({
  reason: z.string().min(1, 'Please select a reason'),
  description: z.string().min(20, 'Please provide detailed explanation (at least 20 characters)'),
  evidenceFiles: z.array(z.string()).optional(),
});

export type DisputeFormData = z.infer<typeof disputeSchema>;
