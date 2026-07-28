import { KYCDocument, User } from '@/types';
import { VerificationFormData } from '@/lib/validators/verification';
import { getStoredUser, saveStoredUser } from './auth';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

const KYC_DOCS_KEY = 'secure_escrow_kyc_documents';

export const verificationApi = {
  async getVerificationStatus(): Promise<{ status: User['kycStatus']; documents: KYCDocument[] }> {
    await delay(150);
    const user = getStoredUser();
    let docs: KYCDocument[] = [];
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(KYC_DOCS_KEY);
      if (stored) {
        try {
          docs = JSON.parse(stored);
        } catch {
          // Fallback
        }
      }
    }
    return {
      status: user.kycStatus,
      documents: docs,
    };
  },

  async submitVerification(data: VerificationFormData): Promise<User> {
    await delay(400);
    const user = getStoredUser();

    const doc: KYCDocument = {
      id: `kyc-${Date.now()}`,
      documentType: data.documentType,
      documentNumber: data.documentNumber,
      fileUrl: data.documentFrontUrl || 'https://via.placeholder.com/600x400.png?text=Document+Upload',
      fileName: `${data.documentType}_${data.documentNumber}.png`,
      status: 'approved', // Auto-approves in mock mode so user can test link creation immediately!
      uploadedAt: new Date().toISOString(),
    };

    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(KYC_DOCS_KEY);
      const existing = stored ? JSON.parse(stored) : [];
      localStorage.setItem(KYC_DOCS_KEY, JSON.stringify([doc, ...existing]));
    }

    const updatedUser: User = {
      ...user,
      kycStatus: 'verified', // Set to verified
    };

    saveStoredUser(updatedUser);
    return updatedUser;
  },
};
