import { z } from 'zod';

export const verificationSchema = z.object({
  documentType: z.enum(['passport', 'national_id', 'driver_license', 'bvn_nin', 'utility_bill'], {
    message: 'Please select a document type',
  }),
  documentNumber: z.string().min(4, 'Document/Identification number is required'),
  documentFrontUrl: z.string().min(1, 'Please upload document front image'),
  documentBackUrl: z.string().optional(),
  selfieUrl: z.string().min(1, 'Please complete selfie liveness check'),
});

export type VerificationFormData = z.infer<typeof verificationSchema>;
