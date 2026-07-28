'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { InputOTP } from '@/components/ui/input-otp';
import { Alert } from '@/components/ui/alert';
import { Mail, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function VerifyEmailPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [resent, setResent] = useState(false);

  const handleVerify = () => {
    if (code.length < 6) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      router.push('/onboarding');
    }, 500);
  };

  return (
    <div className="flex flex-col gap-6 text-center">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center text-primary">
        <Mail className="w-7 h-7" />
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-dark">Check your email</h1>
        <p className="text-sm text-dark-muted">
          We sent a 6-digit confirmation code to your inbox.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 my-2">
        <InputOTP length={6} value={code} onChange={setCode} />
        {code.length === 6 && (
          <Button onClick={handleVerify} disabled={isVerifying} className="w-full">
            {isVerifying ? 'Verifying Code...' : 'Verify Email'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>

      {resent && (
        <Alert variant="success">A new confirmation code has been dispatched to your email.</Alert>
      )}

      <div className="flex flex-col gap-2 pt-2 border-t border-border">
        <button
          onClick={() => setResent(true)}
          className="text-xs text-primary font-semibold hover:underline"
        >
          Didn&apos;t receive the email? Resend code
        </button>

        <Link href="/onboarding" className="text-xs text-dark-muted hover:text-dark underline mt-1">
          Skip for now and continue to onboarding
        </Link>
      </div>
    </div>
  );
}
