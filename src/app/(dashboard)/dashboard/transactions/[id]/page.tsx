"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { useTransactionDetail, useTransactions } from "@/hooks/useTransactions";
import { useAuth } from "@/hooks/useAuth";
import { useUIStore } from "@/store/useUIStore";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VerificationStatusBadge } from "@/components/verification/VerificationModal";
import {
	ArrowLeft,
	AlertTriangle,
	Copy,
	Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function TransactionDetailPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { user } = useAuth();
	const { data: tx, isLoading } = useTransactionDetail(id);
	const { fundTransaction, releaseFunds, isFunding, isReleasing } =
		useTransactions();
	const { openVerificationModal } = useUIStore();

	const [copied, setCopied] = useState(false);
	const [disputeModalOpen, setDisputeModalOpen] = useState(false);
	const [disputeReason, setDisputeReason] = useState("");
	const [disputeDesc, setDisputeDesc] = useState("");

	if (isLoading) {
		return (
			<div className="p-8 text-center text-dark-muted font-medium">
				Loading agreement details...
			</div>
		);
	}

	if (!tx) {
		return (
			<div className="flex flex-col items-center gap-4 py-12 text-center">
				<h2 className="text-xl font-bold text-dark">
					Transaction Not Found
				</h2>
				<p className="text-sm text-dark-muted">
					The requested transaction reference does not exist or has
					been removed.
				</p>
				<Button variant="outline">
					<Link href="/dashboard/transactions">
						Back to Transactions
					</Link>
				</Button>
			</div>
		);
	}

	const isPayer = user?.email.toLowerCase() === tx.payerEmail.toLowerCase();
	const isPayee = user?.email.toLowerCase() === tx.payeeEmail.toLowerCase();

	const handleCopyInviteLink = () => {
		const link = `${window.location.origin}/invite/${tx.inviteToken}`;
		navigator.clipboard.writeText(link);
		setCopied(true);
		toast.add({
			type: "success",
			description: "Invite link copied to clipboard!",
		});
		setTimeout(() => setCopied(false), 2500);
	};

	const handleReleaseFunds = async () => {
		// Checkpoint check: if current user is Payee and is unverified, gate release funds behind verification!
		if (isPayee && user?.kycStatus !== "verified") {
			openVerificationModal(
				"Identity verification is required before releasing or receiving escrow funds.",
				async () => {
					await releaseFunds(tx.id);
				},
			);
			return;
		}

		try {
			await releaseFunds(tx.id);
		} catch (err: any) {
			toast.add({
				type: "error",
				description: err.message || "Failed to release funds.",
			});
		}
	};

	return (
		<div className="flex flex-col gap-6">
			{/* Top Navigation Back Link */}
			<Link
				href="/dashboard/transactions"
				className="inline-flex items-center gap-2 text-xs font-semibold text-dark-muted hover:text-dark"
			>
				<ArrowLeft className="w-4 h-4" />
				Back to Transactions List
			</Link>

			{/* Header Info Banner */}
			<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-border shadow-sm">
				<div className="flex flex-col gap-1">
					<div className="flex items-center gap-3">
						<h1 className="text-2xl font-bold text-dark">
							{tx.title}
						</h1>
						<Badge
							variant="primary"
							className="uppercase font-mono text-xs"
						>
							{tx.id}
						</Badge>
					</div>
					<p className="text-xs text-dark-muted">{tx.description}</p>
				</div>

				<div className="flex items-center gap-3 flex-wrap">
					<Button
						variant="outline"
						size="sm"
						onClick={handleCopyInviteLink}
					>
						{copied ? (
							<Check className="w-4 h-4 mr-1 text-accent" />
						) : (
							<Copy className="w-4 h-4 mr-1" />
						)}
						{copied ? "Link Copied" : "Share Invite Link"}
					</Button>

					{/* Action CTAs based on role and status */}
					{tx.status === "pending" && isPayer && (
						<Button
							size="sm"
							onClick={() => fundTransaction(tx.id)}
							disabled={isFunding}
						>
							{isFunding
								? "Funding..."
								: `Fund Escrow (₦${tx.buyerTotal.toLocaleString()})`}
						</Button>
					)}

					{(tx.status === "funded" ||
						tx.status === "in_progress") && (
						<Button
							size="sm"
							onClick={handleReleaseFunds}
							disabled={isReleasing}
						>
							{isReleasing
								? "Releasing..."
								: "Confirm Delivery & Release Funds"}
						</Button>
					)}

					{tx.status !== "released" && tx.status !== "disputed" && (
						<Button
							variant="ghost"
							size="sm"
							onClick={() => setDisputeModalOpen(true)}
							className="text-red-600 hover:bg-red-50"
						>
							Raise Dispute
						</Button>
					)}
				</div>
			</div>

			{/* Grid: Details & Timeline */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Left Column: Escrow Status Timeline & Messages */}
				<div className="lg:col-span-2 flex flex-col gap-6">
					{/* Status Stepper Timeline */}
					<Card>
						<CardHeader>
							<CardTitle className="text-base">
								Escrow Progress Timeline
							</CardTitle>
						</CardHeader>
						<CardContent className="p-6">
							<div className="flex flex-col gap-6 relative before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-border">
								{tx.timeline.map((step, idx) => (
									<div
										key={idx}
										className="flex items-start gap-4 relative z-10"
									>
										<div
											className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
												step.completed
													? "bg-accent text-white ring-4 ring-white"
													: "bg-dark/10 text-dark-muted ring-4 ring-white"
											}`}
										>
											{step.completed ? (
												<Check className="w-4 h-4" />
											) : (
												idx + 1
											)}
										</div>
										<div className="flex flex-col gap-0.5">
											<span
												className={`text-sm font-bold ${step.completed ? "text-dark" : "text-dark-muted"}`}
											>
												{step.label}
											</span>
											<span className="text-xs text-dark-muted">
												{step.timestamp}
											</span>
										</div>
									</div>
								))}
							</div>
						</CardContent>
					</Card>

					{/* Party Verification Checkpoint Status Banner */}
					<Card>
						<CardHeader>
							<CardTitle className="text-base">
								Agreement Parties & Verification Gating
							</CardTitle>
						</CardHeader>
						<CardContent className="flex flex-col gap-4">
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								{/* Payer */}
								<div className="p-4 rounded-xl border border-border bg-dark/5 flex flex-col gap-2">
									<div className="flex items-center justify-between">
										<span className="text-xs font-semibold uppercase text-dark-muted">
											Payer (Buyer)
										</span>
										<VerificationStatusBadge
											status={
												tx.payerVerified
													? "verified"
													: "unverified"
											}
										/>
									</div>
									<h4 className="font-bold text-dark text-base">
										{tx.payerName}
									</h4>
									<span className="text-xs text-dark-muted">
										{tx.payerEmail}
									</span>
									<span className="text-[11px] text-dark-muted font-medium mt-1">
										Paying total: ₦
										{tx.buyerTotal.toLocaleString()}{" "}
										(Principal + Fee share)
									</span>
								</div>

								{/* Payee */}
								<div className="p-4 rounded-xl border border-border bg-dark/5 flex flex-col gap-2">
									<div className="flex items-center justify-between">
										<span className="text-xs font-semibold uppercase text-dark-muted">
											Payee (Seller)
										</span>
										<VerificationStatusBadge
											status={
												tx.payeeVerified
													? "verified"
													: "unverified"
											}
										/>
									</div>
									<h4 className="font-bold text-dark text-base">
										{tx.payeeName}
									</h4>
									<span className="text-xs text-dark-muted">
										{tx.payeeEmail}
									</span>
									<span className="text-[11px] text-dark-muted font-medium mt-1">
										Receiving net: ₦
										{tx.sellerReceives.toLocaleString()}{" "}
										(Principal − Fee share)
									</span>
								</div>
							</div>

							{!tx.payeeVerified && (
								<div className="bg-amber-50 border border-amber-200 p-3 rounded-lg text-xs text-amber-900 flex items-center gap-2">
									<AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
									<span>
										<strong>
											Payee Verification Note:
										</strong>{" "}
										Payee does not need verification to
										accept this invite or participate, but
										must verify before releasing or
										withdrawing funds.
									</span>
								</div>
							)}
						</CardContent>
					</Card>
				</div>

				{/* Right Column: Financial Summary & Documents */}
				<div className="flex flex-col gap-6">
					<Card className="border-t-4 border-t-primary">
						<CardHeader>
							<CardTitle className="text-base">
								Financial Summary & Fee Split
							</CardTitle>
						</CardHeader>
						<CardContent className="flex flex-col gap-3 text-xs">
							<div className="flex justify-between py-1 border-b border-border">
								<span className="text-dark-muted">
									Principal Amount
								</span>
								<span className="font-bold text-dark">
									₦{tx.amount.toLocaleString()}
								</span>
							</div>
							<div className="flex justify-between py-1 border-b border-border">
								<span className="text-dark-muted">
									Fee Arrangement
								</span>
								<span className="font-semibold capitalize text-dark">
									{tx.feeArrangement.replace("_", " ")}
								</span>
							</div>
							<div className="flex justify-between py-1 border-b border-border">
								<span className="text-dark-muted">
									Total Escrow Fee
								</span>
								<span className="font-semibold text-dark">
									₦{tx.totalFee.toLocaleString()}
								</span>
							</div>
							<div className="flex justify-between py-1 border-b border-border">
								<span className="text-dark-muted">
									Buyer Fee Share
								</span>
								<span className="font-medium text-dark">
									₦{tx.buyerFee.toLocaleString()}
								</span>
							</div>
							<div className="flex justify-between py-1 border-b border-border">
								<span className="text-dark-muted">
									Seller Fee Share
								</span>
								<span className="font-medium text-dark">
									₦{tx.sellerFee.toLocaleString()}
								</span>
							</div>
							<div className="flex justify-between py-2 text-sm font-bold border-t border-border mt-1">
								<span>Buyer Pays Total</span>
								<span className="text-primary">
									₦{tx.buyerTotal.toLocaleString()}
								</span>
							</div>
							<div className="flex justify-between py-1 text-sm font-bold">
								<span>Seller Receives Net</span>
								<span className="text-accent">
									₦{tx.sellerReceives.toLocaleString()}
								</span>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
