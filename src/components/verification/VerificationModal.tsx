'use client';

import React from 'react';
import { useUIStore } from '@/store/useUIStore';
import { useVerificationDraftStore } from '@/store/useVerificationDraftStore';
import { useVerification } from '@/hooks/useVerification';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck, Upload, Camera, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '../ui/field';

const ID_CATEGORIES = [
  { label: "National Identity Number (NIN / National ID)", value: "national_id" },
  { label: "Bank Verification Number (BVN)", value: "bvn_nin" },
  { label: "International Passport", value: "passport" },
  { label: "Driver's License", value: "driver_license" },
]

export function VerificationModal() {
  const isOpen = useUIStore((state) => state.verificationModalOpen);
  const reason = useUIStore((state) => state.verificationModalReason);
  const onSuccessCallback = useUIStore((state) => state.verificationModalOnSuccess);
  const closeModal = useUIStore((state) => state.closeVerificationModal);

  const { draft, setDraft, setStep } = useVerificationDraftStore();
  const { submitVerification, isSubmitting } = useVerification();

  const handleNextStep = () => {
    if (draft.step === 1 && (!draft.documentNumber || draft.documentNumber.length < 4)) return;
    if (draft.step === 2 && !draft.documentFrontUrl) {
      setDraft({ documentFrontUrl: 'https://via.placeholder.com/600x400.png?text=Verified+ID+Document' });
    }
    if (draft.step === 3 && !draft.selfieUrl) {
      setDraft({ selfieUrl: 'https://via.placeholder.com/400x400.png?text=Verified+Selfie' });
    }

    if (draft.step < 3) {
      setStep(draft.step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    try {
      await submitVerification({
        documentType: draft.documentType,
        documentNumber: draft.documentNumber || 'ID-99214-NG',
        documentFrontUrl: draft.documentFrontUrl || 'https://via.placeholder.com/600x400.png?text=Verified+ID',
        selfieUrl: draft.selfieUrl || 'https://via.placeholder.com/400x400.png?text=Selfie',
      });
      if (onSuccessCallback) {
        onSuccessCallback();
      }
      closeModal();
    } catch {
      // Error handled by hook toast
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => { if (!open) closeModal(); }}>
      <SheetContent side="right" className="max-w-lg">
        <SheetHeader>
          <SheetTitle>Identity Verification (KYC)</SheetTitle>
          <SheetDescription>{reason || 'Verify your identity to generate invite links or receive released payouts.'}</SheetDescription>
        </SheetHeader>
      <div className="flex flex-col gap-6 py-2 px-4">
        {/* Context Alert Banner */}
        <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-lg flex items-start gap-3 text-xs text-amber-900 font-medium">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Contextual Verification Checkpoint:</strong> SecureEscrow requires identity verification strictly at the points where money moves or claims are created.
          </div>
        </div>

        {/* Step Progress */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold text-dark-muted">
            <span>Step {draft.step} of 3</span>
            <span>{draft.step === 1 ? 'Document Details' : draft.step === 2 ? 'Upload Front ID' : 'Liveness Check'}</span>
          </div>
          <Progress value={(draft.step / 3) * 100} color="primary" />
        </div>

        {/* STEP 1: Document Details */}
        {draft.step === 1 && (
          <div className="flex flex-col gap-4">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="document-type">Government Issued ID Type</FieldLabel>
                <Select
                  value={draft.documentType}
                  onValueChange={(value) => {
                    if (!value) return;
                    setDraft({ documentType: value })
                  }}
                >
                  <SelectTrigger
                    id="document-type"
                  >
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent alignItemWithTrigger={false}>
                    {ID_CATEGORIES.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="id-number">Identification Number</FieldLabel>
                <Input
                  id="id-number"
                  placeholder="e.g. 12345678901"
                  value={draft.documentNumber}
                  onChange={(e) => setDraft({ documentNumber: e.target.value })}
                />
                <FieldDescription>
                  Encrypted with AES-256 and verified against official databases.
                </FieldDescription>
              </Field>
            </FieldGroup>
          </div>
        )}

        {/* STEP 2: Document Upload */}
        {draft.step === 2 && (
          <div className="flex flex-col gap-4">
            <label className="text-sm font-medium text-dark">Upload Clear Image of Document Front</label>
            <div
              onClick={() => setDraft({ documentFrontUrl: 'https://via.placeholder.com/600x400.png?text=Verified+Front+ID' })}
              className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary transition-colors bg-dark/5"
            >
              {draft.documentFrontUrl ? (
                <div className="flex flex-col items-center gap-2 text-accent">
                  <CheckCircle2 className="w-10 h-10" />
                  <span className="font-semibold text-sm">Front ID Document Attached</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-dark-muted">
                  <Upload className="w-10 h-10 text-primary" />
                  <span className="font-medium text-sm text-dark">Click to simulate document upload</span>
                  <span className="text-xs">Supports JPG, PNG or PDF (max 10MB)</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Liveness Check */}
        {draft.step === 3 && (
          <div className="flex flex-col gap-4">
            <label className="text-sm font-medium text-dark">Liveness & Face Match Check</label>
            <div
              onClick={() => setDraft({ selfieUrl: 'https://via.placeholder.com/400x400.png?text=Verified+Selfie' })}
              className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary transition-colors bg-dark/5"
            >
              {draft.selfieUrl ? (
                <div className="flex flex-col items-center gap-2 text-accent">
                  <CheckCircle2 className="w-10 h-10" />
                  <span className="font-semibold text-sm">Selfie Verified</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-dark-muted">
                  <Camera className="w-10 h-10 text-primary" />
                  <span className="font-medium text-sm text-dark">Take a quick selfie photo</span>
                  <span className="text-xs">Ensure good lighting and face is visible</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-border mt-4">
          {draft.step > 1 ? (
            <Button variant="outline" size="sm" onClick={() => setStep(draft.step - 1)}>
              Back
            </Button>
          ) : (
            <div />
          )}

          <Button size="sm" onClick={handleNextStep} disabled={isSubmitting}>
            {isSubmitting
              ? 'Submitting...'
              : draft.step === 3
              ? 'Complete Verification'
              : 'Continue'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
      </SheetContent>
    </Sheet>
  );
}

export function VerificationStatusBadge({ status }: { status: 'unverified' | 'pending' | 'verified' | 'rejected' }) {
  if (status === 'verified') {
    return (
      <Badge variant="success" className="gap-1.5 px-3 py-1 text-xs">
        <ShieldCheck className="w-3.5 h-3.5" />
        Verified
      </Badge>
    );
  }

  if (status === 'pending') {
    return (
      <Badge variant="warning" className="gap-1.5 px-3 py-1 text-xs">
        Pending Review
      </Badge>
    );
  }

  return (
    <Badge variant="default" className="gap-1.5 px-3 py-1 text-xs text-dark-muted bg-dark/10">
      Unverified
    </Badge>
  );
}
