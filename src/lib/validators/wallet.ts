import { z } from 'zod';

export const addBankAccountSchema = z.object({
  bankName: z.string().min(1, 'Please select a bank'),
  bankCode: z.string().min(1, 'Bank code is required'),
  accountNumber: z.string().length(10, 'Account number must be exactly 10 digits').regex(/^\d+$/, 'Digits only'),
  accountName: z.string().min(2, 'Account name must be verified'),
});

export type AddBankAccountFormData = z.infer<typeof addBankAccountSchema>;

export const withdrawSchema = z.object({
  bankAccountId: z.string().min(1, 'Please select a payout account'),
  amount: z.coerce.number().min(1000, 'Minimum withdrawal is ₦1,000'),
  pin: z.string().length(4, 'Security PIN must be 4 digits'),
});

export type WithdrawFormData = z.infer<typeof withdrawSchema>;
