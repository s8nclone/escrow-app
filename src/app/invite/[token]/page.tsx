'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { useInvite } from '@/hooks/useInvite';
import { useAuth } from '@/hooks/useAuth';
import { AuthModal } from '@/components/auth/AuthModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { ShieldCheck, Lock, ArrowRight, Check } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PublicInvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const router = useRouter();
  const { invite, isLoading, acceptInvite, isAccepting } = useInvite(token);
  const { isLoggedIn, user } = useAuth();

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center p-4">
        <p className="text-sm font-medium text-dark-muted">Loading escrow agreement details...</p>
      </div>
    );
  }

  if (!invite) {
    return (
      <div className="min-h-screen bg-light flex flex-col items-center justify-center p-4 text-center">
        <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-dark mb-1">Invite Link Invalid or Expired</h1>
        <p className="text-sm text-dark-muted mb-6 max-w-sm">
          This escrow agreement link could not be found. Please check with the initiator for a new link.
        </p>
        <Button>
          <Link href="/">
            Return to Home Page
          </Link>
        </Button>
      </div>
    );
  }

  const isCurrentUserInitiator = user?.email.toLowerCase() === invite.initiatorEmail.toLowerCase();
  const invitedRoleText =
    invite.initiatorRole === 'buyer'
      ? "You are being asked to deliver work/goods and receive paid funds (Payee)"
      : "You are being asked to fund this transaction into escrow (Payer)";

  const handleAcceptClick = async () => {
    if (!isLoggedIn) {
      setAuthModalOpen(true);
      return;
    }

    try {
      await acceptInvite();
      setAccepted(true);
      setTimeout(() => {
        router.push(`/dashboard/transactions/${invite.id}`);
      }, 1200);
    } catch {
      // Handled by hook
    }
  };

  const handleAuthSuccess = async () => {
    try {
      await acceptInvite();
      setAccepted(true);
      setTimeout(() => {
        router.push(`/dashboard/transactions/${invite.id}`);
      }, 1200);
    } catch {
      // Handled by hook
    }
  };

  return (
    <div className="min-h-screen bg-light flex flex-col justify-between p-4 md:p-8">
      {/* Top Header */}
      <header className="max-w-2xl mx-auto w-full flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-dark">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
            S
          </div>
          <span>SecureEscrow</span>
        </Link>
        <div className="flex items-center gap-1.5 text-xs text-dark-muted bg-white px-3 py-1.5 rounded-full border border-border">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <span>Protected Escrow Invite</span>
        </div>
      </header>

      {/* Main Card */}
      <main className="flex-1 flex items-center justify-center my-6">
        <div className="w-full max-w-2xl bg-white border border-border rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-6">
          {accepted ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center animate-in fade-in-50">
              <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                <Check className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-dark">Agreement Accepted!</h2>
              <p className="text-sm text-dark-muted">
                You have accepted the escrow agreement. Redirecting to your dashboard...
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-2 border-b border-border pb-4">
                <div className="flex items-center justify-between">
                  <Badge variant="primary" className="uppercase font-mono text-xs">
                    {invite.id}
                  </Badge>
                  <span className="text-xs text-dark-muted">
                    Initiated by <strong>{invite.initiatorName}</strong> ({invite.initiatorEmail})
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-dark">{invite.title}</h1>
                <p className="text-sm text-dark-muted">{invite.description}</p>
              </div>

              <div className="bg-primary-light/50 p-4 rounded-xl border border-primary/20 text-xs text-dark flex flex-col gap-2">
                <span className="font-semibold text-primary text-sm">Your Invited Role</span>
                <p className="font-medium text-dark">{invitedRoleText}</p>
              </div>

              {/* Financial & Fee Breakdown Table */}
              <div className="p-4 rounded-xl border border-border bg-dark/5 flex flex-col gap-3 text-xs">
                <span className="font-bold text-dark text-sm">Financial Terms & Fee Breakdown</span>

                <div className="flex justify-between py-1 border-b border-border">
                  <span className="text-dark-muted">Principal Amount</span>
                  <span className="font-bold text-dark text-sm">₦{invite.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border">
                  <span className="text-dark-muted">Selected Fee Split</span>
                  <span className="font-semibold text-dark capitalize">{invite.feeArrangement.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border">
                  <span className="text-dark-muted">Total Escrow Fee</span>
                  <span className="font-medium text-dark">₦{invite.totalFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-border">
                  <span className="text-dark-muted">Buyer Total Payment</span>
                  <span className="font-bold text-primary">₦{invite.buyerTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-1 font-bold">
                  <span className="text-dark-muted">Seller Net Payout</span>
                  <span className="text-accent">₦{invite.sellerReceives.toLocaleString()}</span>
                </div>
              </div>

              {/* Information Alert */}
              <Alert variant="info">
                By clicking <strong>Accept Agreement</strong>, you agree to the terms, specified deliverables, and fee split established above. No identity verification is required to accept.
              </Alert>

              {/* Primary Action Button */}
              {isCurrentUserInitiator ? (
                <Button variant="outline" className="w-full">
                  <Link href={`/dashboard/transactions/${invite.id}`}>
                    You Initiated This Transaction (View Details)
                  </Link>
                </Button>
              ) : (
                <Button
                  size="lg"
                  onClick={handleAcceptClick}
                  disabled={isAccepting}
                  className="w-full"
                >
                  {isAccepting ? 'Accepting Agreement...' : 'Accept Agreement & Enter Escrow'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </>
          )}
        </div>
      </main>

      {/* Inline Auth Modal for Unauthenticated Users */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        title="Sign in or Create Account to Accept Invite"
        description="Your invite context will be preserved automatically after sign-in."
      />

      <footer className="text-center text-xs text-dark-muted py-4">
        &copy; {new Date().getFullYear()} SecureEscrow Inc. All rights reserved.
      </footer>
    </div>
  );
}
