"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTransactions } from "@/hooks/useTransactions";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Tabs } from "@/components/ui/tabs";
import {
	Table,
	TableHeader,
	TableBody,
	TableRow,
	TableHead,
	TableCell,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { PlusCircle, Search, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const ROLE_FILTER = [
	{ label: "All My Roles", value: "all" }, 
	{ label: "Payer Only", value: "payer" },
	{ label: "Payee Only", value: "payee" },
];

export default function TransactionsListPage() {
	const [statusTab, setStatusTab] = useState<string>("all");
	const [roleFilter, setRoleFilter] = useState<string>("all");
	const [search, setSearch] = useState<string>("");

	const { transactions, isLoading } = useTransactions({
		status: statusTab,
		role: roleFilter,
		search,
	});

	const getStatusBadge = (status: string) => {
		switch (status) {
			case "pending":
				return <Badge variant="warning">Pending</Badge>;
			case "funded":
				return <Badge variant="primary">Funded</Badge>;
			case "in_progress":
				return <Badge variant="primary">In Progress</Badge>;
			case "released":
				return <Badge variant="success">Released</Badge>;
			case "disputed":
				return <Badge variant="error">Disputed</Badge>;
			case "cancelled":
				return <Badge variant="default">Cancelled</Badge>;
			default:
				return <Badge variant="default">{status}</Badge>;
		}
	};

	return (
		<div className="flex flex-col gap-6">
			{/* Header */}
			<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold text-dark">
						Escrow Transactions
					</h1>
					<p className="text-sm text-dark-muted">
						Manage, track, and release payments protected in escrow.
					</p>
				</div>
				<Button>
					<Link href="/dashboard/escrow/new" className="inline-flex items-center">
						<PlusCircle className="w-4 h-4 mr-2" />
						Create New Escrow
					</Link>
				</Button>
			</div>

			{/* Filter Toolbar */}
			<Card>
				<CardContent className="p-4 flex flex-col gap-4">
					<Tabs
						tabs={[
							{ id: "all", label: "All Statuses" },
							{ id: "pending", label: "Pending" },
							{ id: "funded", label: "Funded" },
							{ id: "in_progress", label: "In Progress" },
							{ id: "released", label: "Released" },
							{ id: "disputed", label: "Disputed" },
						]}
						activeTab={statusTab}
						onChange={setStatusTab}
					/>

					<div className="flex flex-col sm:flex-row items-center gap-3">
						<div className="relative flex-1 w-full">
							<Search className="w-4 h-4 absolute left-3 top-3 text-dark-muted" />
							<input
								type="text"
								placeholder="Search by title, reference ID, counterparty email..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								className="w-full pl-9 pr-4 py-2 bg-white border border-border rounded-lg text-sm text-dark focus:outline-none focus:ring-2 focus:ring-primary/20"
							/>
						</div>

						<Select
							items={ROLE_FILTER}
							defaultValue="all"
							onValueChange={(value) => {
								if (!value) return;
								setRoleFilter(value);
							}}
						>
							<SelectTrigger>
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								{ROLE_FILTER.map((role) => (
									<SelectItem
										key={role.value}
										value={role.value}
									>
										{role.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</CardContent>
			</Card>

			{/* Transactions List */}
			<Card>
				<CardContent className="p-0">
					{isLoading ? (
						<div className="p-6 flex flex-col gap-3">
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
							<Skeleton className="h-12 w-full" />
						</div>
					) : transactions.length === 0 ? (
						<div className="p-12 text-center flex flex-col items-center gap-3">
							<div className="w-12 h-12 rounded-full bg-dark/5 flex items-center justify-center text-dark-muted">
								<Lock className="w-6 h-6" />
							</div>
							<h3 className="text-base font-bold text-dark">
								No matching transactions found
							</h3>
							<p className="text-xs text-dark-muted max-w-sm">
								Try adjusting your search query or tab filters
								to see other agreements.
							</p>
						</div>
					) : (
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Ref ID</TableHead>
									<TableHead>Title & Category</TableHead>
									<TableHead>Counterparty</TableHead>
									<TableHead>Amount (NGN)</TableHead>
									<TableHead>Fee Arrangement</TableHead>
									<TableHead>Status</TableHead>
									<TableHead className="text-right">
										Action
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{transactions.map((tx) => (
									<TableRow key={tx.id}>
										<TableCell className="font-mono text-xs font-semibold text-dark-muted">
											{tx.id}
										</TableCell>
										<TableCell>
											<div className="flex flex-col">
												<span className="font-semibold text-dark text-sm">
													{tx.title}
												</span>
												<span className="text-xs text-dark-muted">
													{tx.category}
												</span>
											</div>
										</TableCell>
										<TableCell className="text-xs text-dark font-medium">
											{tx.counterpartyName ||
												tx.counterpartyEmail}
										</TableCell>
										<TableCell className="font-bold text-dark text-sm">
											₦{tx.amount.toLocaleString()}
										</TableCell>
										<TableCell className="text-xs capitalize text-dark-muted">
											{tx.feeArrangement.replace(
												"_",
												" ",
											)}
										</TableCell>
										<TableCell>
											{getStatusBadge(tx.status)}
										</TableCell>
										<TableCell className="text-right">
											<Button variant="outline" size="sm">
												<Link
													href={`/dashboard/transactions/${tx.id}`}
                          className="whitespace-nowrap"
												>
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
