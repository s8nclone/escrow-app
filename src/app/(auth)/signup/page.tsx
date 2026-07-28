"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema, SignupFormData } from "@/lib/validators/auth";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Alert } from "@/components/ui/alert";
import { ArrowRight, EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";

export default function SignupPage() {
	const { signup, loginWithGoogle, isSigningUp } = useAuth();
	const [serverError, setServerError] = useState("");
	const [view, setView] = useState(false);

	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
		control,
	} = useForm<SignupFormData>({
		resolver: zodResolver(signupSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			terms: true,
		},
	});

	const passwordValue = watch("password") || "";

	const calculatePasswordStrength = (pwd: string) => {
		let score = 0;
		if (pwd.length >= 8) score += 33;
		if (/[A-Z]/.test(pwd)) score += 33;
		if (/[0-9]/.test(pwd)) score += 34;
		return Math.min(100, score);
	};

	const strength = calculatePasswordStrength(passwordValue);

	const getStrengthColor = (val: number) => {
		if (val <= 33) return "error";
		if (val <= 66) return "warning";
		return "accent";
	};

	const onSubmit = async (data: SignupFormData) => {
		setServerError("");
		try {
			await signup(data);
		} catch (err: any) {
			setServerError(
				err.message || "Registration failed. Please try again.",
			);
		}
	};

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-col gap-1">
				<h1 className="text-2xl font-bold text-dark">
					Create your account
				</h1>
				<p className="text-sm text-dark-muted">
					Get started in under 30 seconds with zero initial paperwork.
				</p>
			</div>

			{/* Google OAuth Option */}
			<Button
				type="button"
				variant="outline"
				onClick={() => loginWithGoogle()}
				className="w-full flex items-center justify-center gap-2 border-border text-dark font-medium py-2.5"
			>
				<svg className="w-5 h-5" viewBox="0 0 24 24">
					<path
						fill="#4285F4"
						d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
					/>
					<path
						fill="#34A853"
						d="M12 24c3.24 0 5.95-1.08 7.93-2.92l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.15C3.26 21.3 7.31 24 12 24z"
					/>
					<path
						fill="#FBBC05"
						d="M5.28 14.26c-.25-.72-.38-1.49-.38-2.26s.13-1.54.38-2.26V6.59H1.29C.47 8.22 0 10.06 0 12s.47 3.78 1.29 5.41l3.99-3.15z"
					/>
					<path
						fill="#EA4335"
						d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.99 3.15c.95-2.83 3.6-4.99 6.72-4.99z"
					/>
				</svg>
				<span>Continue with Google</span>
			</Button>

			<div className="relative flex items-center justify-center">
				<div className="w-full border-t border-border" />
				<span className="bg-white px-3 text-xs uppercase text-dark-muted font-medium absolute">
					or continue with email
				</span>
			</div>

			{serverError && <Alert variant="error">{serverError}</Alert>}

			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col gap-4"
			>
				<FieldGroup>
					<Controller
						name="name"
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="fullname">
									Full Name
								</FieldLabel>
								<Input
									{...field}
									id="fullname"
									aria-invalid={fieldState.invalid}
									placeholder="e.g. Alex Morgan"
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>

					<Controller
						name="email"
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="email">
									Work or Personal Email
								</FieldLabel>
								<Input
									{...field}
									id="email"
									aria-invalid={fieldState.invalid}
									placeholder="alex@example.com"
								/>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>

					<Controller
						name="password"
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="email">
								Password
								</FieldLabel>
								<InputGroup>
									<InputGroupInput
										{...field}
										type={view ? "text" : "password"}
										id="password"
										aria-invalid={fieldState.invalid}
										placeholder="Minimum 8 characters"
									/>
									<InputGroupAddon
										align="inline-end"
										onClick={() => setView(!view)}
										className="cursor-pointer transition-all duration-100"
									>
										{view ? <EyeIcon /> : <EyeOffIcon />}
									</InputGroupAddon>
								</InputGroup>
								<FieldDescription>
									{passwordValue.length > 0 && (
										<div className="flex flex-col gap-1 mt-1">
										<div className="flex justify-between items-center text-xs text-dark-muted">
											<span>Password Strength</span>
											<span className="font-medium capitalize text-dark">
											{strength <= 33
												? "Weak"
												: strength <= 66
												? "Medium"
												: "Strong"}
											</span>
										</div>
										<Progress
											value={strength}
											color={getStrengthColor(strength)}
											className="h-1.5"
										/>
										</div>
									)}
								</FieldDescription>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>
				</FieldGroup>

				<label className="flex items-start gap-2 text-xs text-dark-muted cursor-pointer mt-1">
					<input
						type="checkbox"
						className="mt-0.5 rounded border-border text-primary focus:ring-primary/20 w-4 h-4"
						{...register("terms")}
					/>
					<span>
						I agree to SecureEscrow&apos;s{" "}
						<Link
							href="/legal/terms"
							className="text-primary font-medium hover:underline"
						>
							Terms of Service
						</Link>{" "}
						and{" "}
						<Link
							href="/legal/privacy"
							className="text-primary font-medium hover:underline"
						>
							Privacy Policy
						</Link>
						.
					</span>
				</label>
				{errors.terms?.message && (
					<span className="text-xs text-red-600 font-medium">
						{errors.terms.message}
					</span>
				)}

				<Button
					type="submit"
					size="lg"
					className="w-full mt-2"
					disabled={isSigningUp}
				>
					{isSigningUp ? "Creating Account..." : "Create Account"}
					<ArrowRight className="w-4 h-4 ml-2" />
				</Button>
			</form>

			<p className="text-center text-xs text-dark-muted">
				Already have an account?{" "}
				<Link
					href="/login"
					className="text-primary font-semibold hover:underline"
				>
					Log in
				</Link>
			</p>
		</div>
	);
}
