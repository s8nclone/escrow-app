'use client';

import React, { useState } from 'react';
import { useWallet } from '@/hooks/useWallet';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Plus, ArrowUpRight, Building2 } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';

const BANK_LIST = [
  { label: 'Guaranty Trust Bank (GTBank)', value: 'Guaranty Trust Bank (GTBank)' },
  { label: 'Zenith Bank', value: 'Zenith Bank' },
  { label: 'Access Bank', value: 'Access Bank' },
  { label: 'First Bank of Nigeria', value: 'First Bank of Nigeria' },
  { label: 'United Bank for Africa (UBA)', value: 'United Bank for Africa (UBA)' },
  { label: 'Kuda Bank', value: 'Kuda Bank' },
]

export default function WalletPage() {
  const { user } = useAuth();
  const { balances, bankAccounts, addBankAccount, withdraw, isAddingBank, isWithdrawing } = useWallet();
  const { openVerificationModal } = useUIStore();

  const [addBankModalOpen, setAddBankModalOpen] = useState(false);
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);

  // Form states
  const [bankName, setBankName] = useState('Guaranty Trust Bank (GTBank)');
  const [bankCode, setBankCode] = useState('058');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');

  const [selectedBankId, setSelectedBankId] = useState(bankAccounts[0]?.id || '');
  const [withdrawAmount, setWithdrawAmount] = useState(50000);
  const [withdrawPin, setWithdrawPin] = useState('1234');

  const handleAddBank = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountNumber || accountNumber.length !== 10) return;
    try {
      await addBankAccount({
        bankName,
        bankCode,
        accountNumber,
        accountName: accountName || user?.name || 'ALEX MORGAN',
      });
      setAddBankModalOpen(false);
      setAccountNumber('');
    } catch {
      // Handled
    }
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user?.kycStatus !== 'verified') {
      setWithdrawModalOpen(false);
      openVerificationModal(
        'Identity verification is required before initiating wallet withdrawals to bank accounts.',
        async () => {
          setWithdrawModalOpen(true);
        }
      );
      return;
    }

    try {
      await withdraw({
        bankAccountId: selectedBankId || bankAccounts[0]?.id || 'bnk-1',
        amount: Number(withdrawAmount),
        pin: withdrawPin,
      });
      setWithdrawModalOpen(false);
    } catch {
      // Handled
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Wallet & Payouts</h1>
          <p className="text-sm text-dark-muted">Manage available balances, linked bank accounts, and payouts.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setAddBankModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Bank Account
          </Button>
          <Button onClick={() => setWithdrawModalOpen(true)}>
            <ArrowUpRight className="w-4 h-4 mr-2" />
            Withdraw Funds
          </Button>
        </div>
      </div>

      {/* Balances Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-dark-muted uppercase tracking-wider">Available Balance</span>
            <h3 className="text-2xl font-bold text-dark">₦{balances.available.toLocaleString()}</h3>
            <span className="text-xs text-dark-muted">Cleared & withdrawable immediately</span>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent">
          <CardContent className="p-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-dark-muted uppercase tracking-wider">Active Escrow Protection</span>
            <h3 className="text-2xl font-bold text-dark">₦{balances.inEscrow.toLocaleString()}</h3>
            <span className="text-xs text-dark-muted">Locked in active transactions</span>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-dark-muted uppercase tracking-wider">Pending Release</span>
            <h3 className="text-2xl font-bold text-dark">₦{balances.pendingRelease.toLocaleString()}</h3>
            <span className="text-xs text-dark-muted">Awaiting delivery confirmation</span>
          </CardContent>
        </Card>
      </div>

      {/* Linked Bank Accounts */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Linked Bank Accounts</CardTitle>
          <Button variant="outline" size="sm" onClick={() => setAddBankModalOpen(true)}>
            <Plus className="w-3.5 h-3.5 mr-1" /> Add Account
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {bankAccounts.length === 0 ? (
            <p className="p-6 text-xs text-dark-muted text-center">No bank accounts linked yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bank Name</TableHead>
                  <TableHead>Account Number</TableHead>
                  <TableHead>Account Name</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bankAccounts.map((acc) => (
                  <TableRow key={acc.id}>
                    <TableCell className="font-semibold text-dark text-sm flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-primary" />
                      {acc.bankName}
                    </TableCell>
                    <TableCell className="font-mono text-xs font-semibold text-dark">{acc.accountNumber}</TableCell>
                    <TableCell className="text-xs text-dark font-medium">{acc.accountName}</TableCell>
                    <TableCell>
                      {acc.isDefault ? (
                        <Badge variant="primary">Default Payout</Badge>
                      ) : (
                        <Badge variant="default">Verified</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add Bank Account Modal */}
      <Modal isOpen={addBankModalOpen} onClose={() => setAddBankModalOpen(false)} title="Link Bank Payout Account">
        <form onSubmit={handleAddBank} className="flex flex-col gap-4">
        <FieldGroup>
            <Field>
              <FieldLabel htmlFor="bankname">Select Bank</FieldLabel>
              <Select
                name="bankname"
                value={bankName}
                onValueChange={(value) => {
                  if (!value) return;
                  setBankName(value)
                }}
              >
                <SelectTrigger
                  id="bankname"
                >
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {BANK_LIST.map((bank) => (
                    <SelectItem key={bank.value} value={bank.value}>
                      {bank.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="accountNumber">10-Digit NUBAN Account Number</FieldLabel>
              <Input
                id="accountNumber"
                type="number"
                value={accountNumber}
                maxLength={10}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="0123456789"
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="accountName">Verified Account Name</FieldLabel>
              <Input
                id="accountName"
                value={accountName}
                onChange={(e => setAccountName(e.target.value))}
                placeholder="e.g ALEX MORGAN"
                required
              />
            </Field>
            <FieldDescription>
              Must match your registered identity name
            </FieldDescription>
          </FieldGroup>

          <Button type="submit" className="w-full mt-2" disabled={isAddingBank}>
            {isAddingBank ? 'Linking Account...' : 'Link Bank Account'}
          </Button>
        </form>
      </Modal>

      {/* Withdraw Modal */}
      <Modal isOpen={withdrawModalOpen} onClose={() => setWithdrawModalOpen(false)} title="Withdraw Funds to Bank">
        <form onSubmit={handleWithdraw} className="flex flex-col gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="bankId">Select Payout Bank Account</FieldLabel>
              <Select
                name="bankId"
                value={selectedBankId}
                onValueChange={(value) => {
                  if (!value) return;
                  setSelectedBankId(value)
                }}
              >
                <SelectTrigger
                  id="bankId"
                >
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {bankAccounts.map((bank) => (
                    <SelectItem key={bank.id} value={bank.id}>
                      `${bank.bankName} (${bank.accountNumber})`
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="withdrawal_amount">Withdrawal Amount (NGN)</FieldLabel>
              <Input
                id="withdrawal_amount"
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                required
              />
              <FieldDescription>
                {`Available for withdrawal: ₦${balances.available.toLocaleString()}`}
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="password">4-Digit Security Pin</FieldLabel>
              <Input
                id="password"
                type="password"
                maxLength={4}
                value={withdrawPin}
                onChange={(e => setWithdrawPin(e.target.value))}
                required
              />
            </Field>
          </FieldGroup>

          <Button type="submit" className="w-full mt-2" disabled={isWithdrawing}>
            {isWithdrawing ? 'Processing Withdrawal...' : 'Confirm Withdrawal'}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
