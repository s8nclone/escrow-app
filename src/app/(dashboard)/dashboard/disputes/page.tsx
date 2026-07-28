"use client";

import React from "react";
import Link from "next/link";
import { useDisputes } from "@/hooks/useDisputes";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
	Table,
	TableHeader,
	TableBody,
	TableRow,
	TableHead,
	TableCell,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldAlert } from "lucide-react";

export default function DisputesListPage() {
	const { disputes, isLoading } = useDisputes();

	const getDisputeStatusBadge = (status: string) => {
		switch (status) {
			case "open":
				return <Badge variant="warning">Open</Badge>;
			case "under_review":
				return <Badge variant="primary">Under Review</Badge>;
			case "resolved":
				return <Badge variant="success">Resolved</Badge>;
			default:
				return <Badge variant="default">{status}</Badge>;
		}
	};

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold text-dark">
						Disputes & Claims
					</h1>
					<p className="text-sm text-dark-muted">
						Track neutral escrow resolution mediation tickets.
					</p>
				</div>
			</div>

			<Card>
				<CardContent className="p-0">
					{isLoading ? (
						<div className="p-6 flex flex-col gap-3">
							<Skeleton className="h-10 w-full" />
							<Skeleton className="h-10 w-full" />
						</div>
					) : disputes.length === 0 ? (
						<div className="p-12 text-center flex flex-col items-center gap-3">
							<div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center">
								<ShieldAlert className="w-6 h-6" />
							</div>
							<h3 className="text-base font-bold text-dark">
								No Active Disputes
							</h3>
							<p className="text-xs text-dark-muted max-w-sm">
								All your escrow transactions are running
								smoothly without unresolved claims.
							</p>
						</div>
					) : (
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Ticket ID</TableHead>
									<TableHead>Transaction Title</TableHead>
									<TableHead>Reason</TableHead>
									<TableHead>Amount</TableHead>
									<TableHead>Status</TableHead>
									<TableHead className="text-right">
										Action
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{disputes.map((disp) => (
									<TableRow key={disp.id}>
										<TableCell className="font-mono text-xs font-semibold text-dark-muted">
											{disp.id}
										</TableCell>
										<TableCell className="font-semibold text-dark text-sm">
											{disp.transactionTitle}
										</TableCell>
										<TableCell className="text-xs text-dark-muted">
											{disp.reason}
										</TableCell>
										<TableCell className="font-bold text-dark text-sm">
											₦{disp.amount.toLocaleString()}
										</TableCell>
										<TableCell>
											{getDisputeStatusBadge(disp.status)}
										</TableCell>
										<TableCell className="text-right">
											<Button variant="outline" size="sm">
												<Link
													href={`/dashboard/disputes/${disp.id}`}
													className="whitespace-nowrap"
												>
													View Case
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
