'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useTransactions } from '@/hooks/useTransactions';
import { useWallet } from '@/hooks/useWallet';
import { useUIStore } from '@/store/useUIStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Wallet,
  Lock,
  PlusCircle,
  ArrowRight,
  ShieldCheck,
  X,
  TrendingUp,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

const activityData = [
  { month: 'Feb', volume: 1200000 },
  { month: 'Mar', volume: 2400000 },
  { month: 'Apr', volume: 1800000 },
  { month: 'May', volume: 3100000 },
  { month: 'Jun', volume: 4500000 },
  { month: 'Jul', volume: 5536000 },
];

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const { transactions, isLoading: isTxLoading } = useTransactions();
  const { balances, isLoading: isWalletLoading } = useWallet();
  const { openVerificationModal } = useUIStore();
  const [promptDismissed, setPromptDismissed] = useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'funded':
        return <Badge variant="primary">Funded</Badge>;
      case 'in_progress':
        return <Badge variant="primary">In Progress</Badge>;
      case 'released':
        return <Badge variant="success">Released</Badge>;
      case 'disputed':
        return <Badge variant="error">Disputed</Badge>;
      case 'cancelled':
        return <Badge variant="default">Cancelled</Badge>;
      default:
        return <Badge variant="default">{status}</Badge>;
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Dashboard Overview</h1>
          <p className="text-sm text-dark-muted">Welcome back, {user?.name || 'User'}. Here is your escrow activity overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Link href="/dashboard/wallet" className="inline-flex items-center whitespace-nowrap">
              <Wallet className="w-4 h-4 mr-2" />
              Withdraw
            </Link>
          </Button>
          <Button>
            <Link href="/dashboard/transactions/new" className="inline-flex items-center whitespace-nowrap">
              <PlusCircle className="w-4 h-4 mr-2" />
              Start New Escrow
            </Link>
          </Button>
        </div>
      </div>

      {/* Dismissible Verification Prompt Card */}
      {user?.kycStatus !== 'verified' && !promptDismissed && (
        <div className="bg-primary-light border border-primary/30 p-4 rounded-xl flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1 text-sm">
              <h4 className="font-bold text-dark">Identity Verification Incomplete</h4>
              <p className="text-dark-muted text-xs">
                You can browse, join, and fund transactions as a buyer unverified. Verification is only required when you generate transaction invite links or receive released payouts.
              </p>
              <button
                onClick={() => openVerificationModal('Complete verification now to lift all gating limits.')}
                className="text-xs font-bold text-primary hover:underline text-left mt-1"
              >
                Complete Identity Verification &rarr;
              </button>
            </div>
          </div>
          <button
            onClick={() => setPromptDismissed(true)}
            className="text-dark-muted hover:text-dark p-1"
            aria-label="Dismiss prompt"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Card className="border-l-4 border-l-primary shadow-sm">
          <CardContent className="p-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-dark-muted uppercase tracking-wider">Available Balance</span>
            {isWalletLoading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <h3 className="text-2xl font-bold text-dark">₦{balances.available.toLocaleString()}</h3>
            )}
            <span className="text-xs text-dark-muted">Ready for bank withdrawal</span>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent shadow-sm">
          <CardContent className="p-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-dark-muted uppercase tracking-wider">Held in Escrow</span>
            {isWalletLoading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <h3 className="text-2xl font-bold text-dark">₦{balances.inEscrow.toLocaleString()}</h3>
            )}
            <span className="text-xs text-dark-muted">Protected across active agreements</span>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500 shadow-sm">
          <CardContent className="p-5 flex flex-col gap-2">
            <span className="text-xs font-semibold text-dark-muted uppercase tracking-wider">Pending Release</span>
            {isWalletLoading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <h3 className="text-2xl font-bold text-dark">₦{balances.pendingRelease.toLocaleString()}</h3>
            )}
            <span className="text-xs text-dark-muted">Awaiting final buyer release</span>
          </CardContent>
        </Card>
      </div>

      {/* Activity Chart Section (Solid single color, no gradient) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="w-4 h-4 text-primary" />
            Escrow Transaction Volume (2026)
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                <XAxis dataKey="month" tickLine={false} stroke="#6B7280" fontSize={12} />
                <YAxis
                  tickLine={false}
                  stroke="#6B7280"
                  fontSize={12}
                  tickFormatter={(val) => `₦${(val / 1000000).toFixed(1)}M`}
                />
                <Tooltip
                  // formatter={(val: number) => [`₦${val.toLocaleString()}`, 'Volume']}
                  contentStyle={{ backgroundColor: '#0A0A0A', color: '#FFF', borderRadius: '8px', border: 'none' }}
                />
                <Bar dataKey="volume" fill="#0052FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Recent Transactions</CardTitle>
          <Link href="/dashboard/transactions" className="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
            View All Transactions <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          {isTxLoading ? (
            <div className="p-6 flex flex-col gap-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-8 text-center flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-dark/5 flex items-center justify-center text-dark-muted">
                <Lock className="w-6 h-6" />
              </div>
              <p className="text-sm text-dark-muted font-medium">No escrow transactions found.</p>
              <Button size="sm">
                <Link href="/dashboard/transactions/new">
                  Start First Escrow
                </Link>
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference ID</TableHead>
                  <TableHead>Title & Category</TableHead>
                  <TableHead>Counterparty</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.slice(0, 5).map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="font-mono text-xs font-semibold text-dark-muted">{tx.id}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-semibold text-dark text-sm">{tx.title}</span>
                        <span className="text-xs text-dark-muted">{tx.category}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-dark font-medium">
                      {tx.counterpartyName || tx.counterpartyEmail}
                    </TableCell>
                    <TableCell className="font-semibold text-dark text-sm">
                      ₦{tx.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{getStatusBadge(tx.status)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Link href={`/dashboard/transactions/${tx.id}`}>
                          View Details
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
