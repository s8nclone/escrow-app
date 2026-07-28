'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useOnboardingDraftStore } from '@/store/useOnboardingDraftStore';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/input';
import { UserRoleChoice } from '@/types';
import { ShoppingBag, Tag, Briefcase, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';

export default function OnboardingPage() {
  const router = useRouter();
  const { step, userRole, displayName, setRole, setProfileInfo, setStep, completeOnboarding } = useOnboardingDraftStore();
  const { updateUserRole, user } = useAuth();

  const handleSelectRole = async (role: UserRoleChoice) => {
    setRole(role);
    try {
      await updateUserRole(role);
    } catch {
      // Non-blocking
    }
  };

  const handleFinish = () => {
    completeOnboarding();
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Segment step indicator */}
      <div className="flex items-center gap-2">
        <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-dark/10'}`} />
        <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-dark/10'}`} />
      </div>

      {step === 1 && (
        <div className="flex flex-col gap-5 animate-in fade-in-50">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-dark">What brings you to SecureEscrow?</h1>
            <p className="text-sm text-dark-muted">Select your primary role so we can tailor your experience.</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <button
              onClick={() => handleSelectRole('buying')}
              className={`p-4 rounded-xl border text-left flex items-start gap-4 transition-all ${
                userRole === 'buying' ? 'border-primary bg-primary-light/50 ring-2 ring-primary/20' : 'border-border hover:border-dark-muted bg-white'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-dark text-base">I&apos;m buying products or services</h3>
                <p className="text-xs text-dark-muted mt-0.5">Protect your payments until items are delivered as promised.</p>
              </div>
            </button>

            <Button
              onClick={() => handleSelectRole('selling')}
              className={`p-4 rounded-xl border text-left flex items-start gap-4 transition-all ${
                userRole === 'selling' ? 'border-primary bg-primary-light/50 ring-2 ring-primary/20' : 'border-border hover:border-dark-muted bg-white'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-dark text-base">I&apos;m selling or delivering work</h3>
                <p className="text-xs text-dark-muted mt-0.5">Ensure buyer funds are locked in escrow before you ship.</p>
              </div>
            </Button>

            <button
              onClick={() => handleSelectRole('broker')}
              className={`p-4 rounded-xl border text-left flex items-start gap-4 transition-all ${
                userRole === 'broker' ? 'border-primary bg-primary-light/50 ring-2 ring-primary/20' : 'border-border hover:border-dark-muted bg-white'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-dark text-base">I&apos;m an agent or broker</h3>
                <p className="text-xs text-dark-muted mt-0.5">Facilitate multi-party escrow transactions and fee splits.</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-5 animate-in fade-in-50">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-dark">Confirm your profile details</h1>
            <p className="text-sm text-dark-muted">How counterparties will identify you in escrow agreements.</p>
          </div>

          <div className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="displayName">Display Name</FieldLabel>
              <Input
                id="displayName"
                value={displayName || user?.name || ''}
                onChange={(e) => setProfileInfo({ displayName: e.target.value })}
                placeholder="e.g. Alex Morgan"
              />

            </Field>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setStep(1)}
              className="text-xs text-dark-muted hover:text-dark font-medium"
            >
              Back
            </button>

            <Button onClick={handleFinish} className="gap-2">
              Go to Dashboard
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
