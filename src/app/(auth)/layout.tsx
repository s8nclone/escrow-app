import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function AuthLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="min-h-screen bg-light flex flex-col justify-between p-4 md:p-4">
			{/* Header Logo */}
			<header className="max-w-md mx-auto w-full flex items-center justify-between py-3">
				<Link
					href="/"
					className="flex items-center gap-2 text-xl font-bold text-dark"
				>
					<div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
						S
					</div>
					<span>SecureEscrow</span>
				</Link>
				<div className="flex items-center gap-1.5 text-xs text-dark-muted bg-white px-3 py-1.5 rounded-full border border-border">
					<ShieldCheck className="w-4 h-4 text-accent" />
					<span>256-Bit Bank Grade Encryption</span>
				</div>
			</header>

			{/* Main Content Box */}
			<main className="flex-1 flex items-center justify-center my-6">
				<div className="w-full max-w-md bg-white border border-border rounded-2xl shadow-xl p-6 sm:p-8">
					{children}
				</div>
			</main>

			{/* Footer */}
			<footer className="text-center text-xs text-dark-muted py-3">
				&copy; {new Date().getFullYear()} SecureEscrow Inc. All rights
				reserved. •{" "}
				<Link href="/legal/terms" className="hover:underline">
					Terms
				</Link>{" "}
				•{" "}
				<Link href="/legal/privacy" className="hover:underline">
					Privacy
				</Link>
			</footer>
		</div>
	);
}
