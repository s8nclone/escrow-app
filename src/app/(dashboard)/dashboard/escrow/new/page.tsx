'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Controller, Resolver, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newTransactionSchema, NewTransactionFormDataOutput } from '@/lib/validators/transaction';
import { calculateEscrowFee } from '@/utils/feeCalculator';
import { useTransactions } from '@/hooks/useTransactions';
import { useAuth } from '@/hooks/useAuth';
import { useUIStore } from '@/store/useUIStore';
import { useTransactionDraftStore } from '@/store/useTransactionDraftStore';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert } from '@/components/ui/alert';
import { Modal } from '@/components/ui/modal';
import { Progress } from '@/components/ui/progress';
import { FeeArrangement, NewTransactionFormDataInput } from '@/types';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Building,
} from 'lucide-react';
import { toast } from '@/components/ui/toast';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';

const CATEGORIES = [
  { label: 'General Goods', value: 'General Goods' },
  { label: 'Electronics & Gadgets', value: 'Electronics' },
  { label: 'Digital Services & Design', value: 'Digital Services' },
  { label: 'Domain Name & Web Assets', value: 'Domain & Web' },
  { label: 'Vehicles & Machinery', value: 'Vehicles' },
  { label: 'Hardware & Solar Equipment', value: 'Hardware & Solar' },
]

const FEE_CATEGORIES = [
  { label: 'Buyer Pays 100% of Fee', value: 'buyer_pays' },
  { label: 'Seller Pays 100% of Fee', value: 'seller_pays' },
  { label: 'Shared 50 / 50 Split', value: 'shared' },
  { label: 'Custom Split Percentage', value: 'custom' },
]

export default function NewTransactionPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { createTransaction, isCreating } = useTransactions();
  const { openVerificationModal } = useUIStore();
  const { draft, setDraft, setStep, resetDraft } = useTransactionDraftStore();

  const [enterpriseModalOpen, setEnterpriseModalOpen] = useState(false);
  const [generatedTxToken, setGeneratedTxToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    handleSubmit,
    watch,
    setValue,
    control,
  } = useForm<NewTransactionFormDataInput, any, NewTransactionFormDataOutput>({
    resolver: zodResolver(newTransactionSchema) as Resolver<NewTransactionFormDataInput, any, NewTransactionFormDataOutput>,
    defaultValues: {
      title: draft.title,
      description: draft.description,
      category: draft.category,
      initiatorRole: draft.initiatorRole,
      counterpartyEmail: draft.counterpartyEmail,
      counterpartyName: draft.counterpartyName,
      amount: draft.amount,
      feeArrangement: draft.feeArrangement,
      customBuyerPercent: draft.customBuyerPercent,
      customSellerPercent: draft.customSellerPercent,
    },
  });

  const amountValue = watch('amount') || 0;
  const feeArrangementValue = watch('feeArrangement') || 'buyer_pays';
  const customBuyerValue = watch('customBuyerPercent') || 50;
  const customSellerValue = watch('customSellerPercent') || 50;

  // Live calculation
  const feeCalc = calculateEscrowFee(
    amountValue,
    feeArrangementValue as FeeArrangement,
    feeArrangementValue === 'custom'
      ? { buyerPercent: customBuyerValue, sellerPercent: customSellerValue }
      : undefined
  );

  const handleNextStep = async () => {
    const currentValues = watch();
    setDraft(currentValues);

    if (draft.step === 1 && (!currentValues.title || currentValues.title.length < 3)) {
      return;
    }

    if (draft.step === 4 && feeCalc.isEnterprise) {
      setEnterpriseModalOpen(true);
      return;
    }

    if (draft.step < 4) {
      setStep(draft.step + 1);
    }
  };

  const onFinalSubmit = async (data: NewTransactionFormDataOutput) => {
    // HARD GATE ON LINK GENERATION: Must be verified to generate link!
    if (user?.kycStatus !== 'verified') {
      openVerificationModal(
        'Identity verification (KYC) is required before generating a transaction invite link.',
        async () => {
          try {
            const tx = await createTransaction(data);
            setGeneratedTxToken(tx.inviteToken);
            resetDraft();
          } catch (err: any) {
            toast.add({ type: 'error', description: err.message });
          }
        }
      );
      return;
    }

    try {
      const tx = await createTransaction(data);
      setGeneratedTxToken(tx.inviteToken);
      resetDraft();
    } catch (err: any) {
      toast.add({ type: 'error', description: err.message || 'Failed to generate link' });
    }
  };

  const handleCopyLink = () => {
    if (!generatedTxToken) return;
    const url = `${window.location.origin}/invite/${generatedTxToken}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.add({ type: 'success', description: 'Invite link copied to clipboard!' });
    setTimeout(() => setCopied(false), 2500);
  };

  if (generatedTxToken) {
    const shareableUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/invite/${generatedTxToken}`;

    return (
      <div className="max-w-xl mx-auto flex flex-col gap-6 py-6 animate-in fade-in-50">
        <div className="bg-white border border-border rounded-2xl p-8 text-center flex flex-col items-center gap-4 shadow-xl">
          <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h1 className="text-2xl font-bold text-dark">Escrow Link Generated!</h1>
          <p className="text-sm text-dark-muted">
            Share this link with your counterparty to accept terms, agree to the fee split, and lock funds into escrow.
          </p>

          <div className="w-full bg-dark/5 p-3.5 rounded-xl border border-border flex items-center justify-between gap-2 text-xs font-mono text-dark overflow-hidden">
            <span className="truncate">{shareableUrl}</span>
            <Button size="sm" onClick={handleCopyLink}>
              {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
              {copied ? 'Copied' : 'Copy Link'}
            </Button>
          </div>

          <div className="flex items-center gap-3 mt-4 w-full">
            <Button variant="outline" className="flex-1">
              <Link href="/dashboard/transactions">
                View Transactions
              </Link>
            </Button>
            <Button className="flex-1">
              <Link href={`/invite/${generatedTxToken}`}>
                Preview Invite Page
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <Link href="/dashboard/transactions" className="inline-flex items-center gap-2 text-xs font-semibold text-dark-muted hover:text-dark">
        <ArrowLeft className="w-4 h-4" />
        Back to Transactions
      </Link>

      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-dark">Create New Escrow Agreement</h1>
        <p className="text-sm text-dark-muted">Set up protected payment terms and generate a shareable invite link.</p>
      </div>

      {/* Stepper Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs font-semibold text-dark-muted">
          <span>Step {draft.step} of 4</span>
          <span>
            {draft.step === 1 && 'General Details'}
            {draft.step === 2 && 'Your Role'}
            {draft.step === 3 && 'Counterparty'}
            {draft.step === 4 && 'Amount & Fee Arrangement'}
          </span>
        </div>
        <Progress value={(draft.step / 4) * 100} color="primary" />
      </div>

      <form onSubmit={handleSubmit(onFinalSubmit)} className="flex flex-col gap-6">
        <Card>
          <CardContent className="p-6">
            {/* STEP 1: General Details */}
            {draft.step === 1 && (
              <div className="flex flex-col gap-4">
                <FieldGroup>
                  <Controller
                    name="title"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="title">Agreement Title</FieldLabel>
                        <Input
                          {...field}
                          id="title"
                          aria-invalid={fieldState.invalid}
                          placeholder="Purchase of MacBook Pro M3 Max"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="category"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field
                        data-invalid={fieldState.invalid}
                      >
                        <FieldLabel htmlFor="category">Transaction Category</FieldLabel>
                        <Select
                          name={field.name}
                          value={field.value}
                          onValueChange={field.onChange}
                          items={CATEGORIES}
                        >
                          <SelectTrigger
                            id="category"
                            aria-invalid={fieldState.invalid}
                          >
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            {CATEGORIES.map((category) => (
                              <SelectItem key={category.value} value={category.value} >
                                {category.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                    )}
                  />

                  <Controller
                    name="description"
                    control={control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="description">Detailed Specifications / Delivery Terms</FieldLabel>
                        <Textarea
                          {...field}
                          id="description"
                          aria-invalid={fieldState.invalid}
                          placeholder="Describe exact conditions required before funds are released..."
                          // className="w-full px-3.5 py-2.5 bg-white border border-border rounded-lg text-sm text-dark"
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </FieldGroup>
              </div>
            )}

            {/* STEP 2: Role Selection */}
            {draft.step === 2 && (
              <div className="flex flex-col gap-4">
                <label className="text-sm font-semibold text-dark">Select your role in this transaction:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setValue('initiatorRole', 'buyer')}
                    className={`p-5 rounded-xl border text-left flex flex-col gap-2 transition-all ${
                      watch('initiatorRole') === 'buyer'
                        ? 'border-primary bg-primary-light/50 ring-2 ring-primary/20'
                        : 'border-border bg-white hover:border-dark-muted'
                    }`}
                  >
                    <span className="font-bold text-dark text-base">I&apos;m Paying (Buyer)</span>
                    <span className="text-xs text-dark-muted">You are funding the escrow to receive goods or services.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValue('initiatorRole', 'seller')}
                    className={`p-5 rounded-xl border text-left flex flex-col gap-2 transition-all ${
                      watch('initiatorRole') === 'seller'
                        ? 'border-primary bg-primary-light/50 ring-2 ring-primary/20'
                        : 'border-border bg-white hover:border-dark-muted'
                    }`}
                  >
                    <span className="font-bold text-dark text-base">I&apos;m Getting Paid (Seller)</span>
                    <span className="text-xs text-dark-muted">You are delivering work or goods and will receive released funds.</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Counterparty Details */}
            {draft.step === 3 && (
              <div className="flex flex-col gap-4">
                <Controller
                  name="counterpartyEmail"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="counterparty-email">
                        Counterparty Email Address
                      </FieldLabel>
                      <Input
                        {...field}
                        id="counterparty-email"
                        type="email"
                        placeholder="counterparty@example.com"
                        aria-invalid={fieldState.invalid}
                      />
                      <FieldDescription>
                        An invitation will be sent to this email address once generated
                      </FieldDescription>
                    </Field>
                  )}
                />

                <Controller
                  name="counterpartyName"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="counterparty-name">Counterparty Name (Optional)</FieldLabel>
                      <Input
                        {...field}
                        id="counterparty-name"
                        aria-invalid={fieldState.invalid}
                        placeholder="e.g. James Bond"
                      />
                    </Field>
                  )}
                />
              </div>
            )}

            {/* STEP 4: Amount & Fee Arrangement (Live Calculator) */}
            {draft.step === 4 && (
              <div className="flex flex-col gap-6">
                <Controller
                  name="amount"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="amount">Transaction Amount (NGN ₦)</FieldLabel>
                      <Input
                        {...field}
                        id="amount"
                        type="number"
                        onChange={(e) => field.onChange(e.target.value)}
                        aria-invalid={fieldState.invalid}
                        placeholder="50000"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <Controller
                  name="feeArrangement"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field
                      orientation="responsive"
                      data-invalid={fieldState.invalid}
                    >
                      <FieldLabel htmlFor="fee-arrangement">Who pays the Escrow Fee?</FieldLabel>
                      <Select
                        name={field.name}
                        value={field.value}
                        onValueChange={field.onChange}
                        items={FEE_CATEGORIES}
                      >
                        <SelectTrigger
                          id="fee-arrangement"
                          aria-invalid={fieldState.invalid}
                        >
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {FEE_CATEGORIES.map((category) => (
                            <SelectItem key={category.value} value={category.value}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  )}
                />

                {feeArrangementValue === 'custom' && (
                  <div className="p-4 rounded-xl border border-border bg-dark/5 flex flex-col gap-3">
                    <span className="text-xs font-semibold text-dark">Custom Fee Split Slider</span>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-dark-muted">Buyer Pays: {customBuyerValue}%</span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={customBuyerValue}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setValue('customBuyerPercent', val);
                            setValue('customSellerPercent', 100 - val);
                          }}
                          className="w-full accent-primary"
                        />
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <span className="text-xs text-dark-muted">Seller Pays: {customSellerValue}%</span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={customSellerValue}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setValue('customSellerPercent', val);
                            setValue('customBuyerPercent', 100 - val);
                          }}
                          className="w-full accent-primary"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Live Breakdown Summary (Matches Marketing Site Pricing Calculator) */}
                <div className="p-4 rounded-xl border border-primary/20 bg-primary-light/40 flex flex-col gap-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-dark text-sm">Live Fee Summary</span>
                    <span className="font-mono text-xs text-primary font-bold">
                      {feeCalc.tier === 'standard' ? '1.5% Standard Rate' : feeCalc.tier === 'premium' ? '1.0% Premium Rate' : 'Enterprise Rate'}
                    </span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-border">
                    <span className="text-dark-muted">Principal Amount</span>
                    <span className="font-bold text-dark">₦{feeCalc.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border">
                    <span className="text-dark-muted">Total Escrow Fee</span>
                    <span className="font-bold text-dark">₦{feeCalc.totalFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border">
                    <span className="text-dark-muted">Buyer Pays Total</span>
                    <span className="font-bold text-primary">₦{feeCalc.buyerTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between py-1 font-bold">
                    <span className="text-dark-muted">Seller Receives Net</span>
                    <span className="text-accent">₦{feeCalc.sellerReceives.toLocaleString()}</span>
                  </div>
                </div>

                {user?.kycStatus !== 'verified' && (
                  <Alert variant="warning" title="Verification Checkpoint Warning">
                    You can fill out this form while unverified. However, clicking <strong>Generate Link</strong> will open identity verification to confirm your identity before the link is published.
                  </Alert>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer Navigation Buttons */}
        <div className="flex items-center justify-between">
          {draft.step > 1 ? (
            <Button type="button" variant="outline" onClick={() => setStep(draft.step - 1)}>
              Back
            </Button>
          ) : (
            <div />
          )}

          {draft.step < 4 ? (
            <Button type="button" onClick={handleNextStep}>
              Continue <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={isCreating}>
              {isCreating ? 'Generating Link...' : 'Generate Shareable Link'}
            </Button>
          )}
        </div>
      </form>

      {/* Enterprise Contact Sales Modal */}
      <Modal
        isOpen={enterpriseModalOpen}
        onClose={() => setEnterpriseModalOpen(false)}
        title="Enterprise Escrow Transaction (₦50M+)"
      >
        <div className="flex flex-col gap-4 text-sm">
          <div className="flex items-center gap-3 p-3 bg-primary-light rounded-xl text-primary">
            <Building className="w-6 h-6 shrink-0" />
            <span>Transactions at or above ₦50,000,000 require dedicated institutional escrow oversight.</span>
          </div>
          <p className="text-dark-muted text-xs">
            Self-serve automated link generation is paused for high-volume enterprise transactions. Our legal & institutional sales team will assign a dedicated escrow officer to negotiate custom rate splits and facilitate binding contracts.
          </p>

          <Button
            onClick={() => {
              setEnterpriseModalOpen(false);
              toast.add({ type: 'info', description: 'Enterprise sales request submitted. A representative will contact you.' });
              router.push('/dashboard/transactions');
            }}
          >
            Contact Institutional Sales Team
          </Button>
        </div>
      </Modal>
    </div>
  );
}
