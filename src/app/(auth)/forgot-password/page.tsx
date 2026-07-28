"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	forgotPasswordSchema,
	ForgotPasswordFormData,
} from "@/lib/validators/auth";
import { authApi } from "@/lib/api/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { ArrowLeft } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

export default function ForgotPasswordPage() {
	const [isSent, setIsSent] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [message, setMessage] = useState("");

	const { handleSubmit, control } = useForm<ForgotPasswordFormData>({
		resolver: zodResolver(forgotPasswordSchema),
	});

	const onSubmit = async (data: ForgotPasswordFormData) => {
		setIsLoading(true);
		try {
			const res = await authApi.requestPasswordReset(data.email);
			setMessage(res.message);
			setIsSent(true);
		} catch {
			setMessage("Failed to send reset link. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="flex flex-col gap-6">
			<Link
				href="/login"
				className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark-muted hover:text-dark"
			>
				<ArrowLeft className="w-4 h-4" />
				Back to Login
			</Link>

			<div className="flex flex-col gap-1">
				<h1 className="text-2xl font-bold text-dark">
					Reset your password
				</h1>
				<p className="text-sm text-dark-muted">
					Enter your account email to receive a password reset link.
				</p>
			</div>

			{isSent ? (
				<Alert variant="success" title="Reset Link Sent">
					<div className="flex flex-col gap-3">
						<p>{message}</p>
						<Button
							variant="outline"
							size="sm"
							className="w-full mt-1"
						>
							<Link href="/login">Return to Login</Link>
						</Button>
					</div>
				</Alert>
			) : (
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="flex flex-col gap-4"
				>
					<Controller
						name="email"
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="email-address">
									Email Address
								</FieldLabel>
								<Input
									{...field}
									id="email-address"
									type="email"
									placeholder="you@example.com"
									data-invalid={fieldState.invalid}
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>

					<Button
						type="submit"
						size="lg"
						className="w-full mt-2"
						disabled={isLoading}
					>
						{isLoading ? "Sending Link..." : "Send Reset Link"}
					</Button>
				</form>
			)}
		</div>
	);
}
