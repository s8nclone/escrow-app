"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "@/lib/validators/auth";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { ArrowRight, EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function LoginPage() {
	const { login, loginWithGoogle, isLoggingIn } = useAuth();
	const [serverError, setServerError] = useState("");
	const [view, setView] = useState(false);

	const {
		handleSubmit,
		control,
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "alex@example.com",
			password: "Password123!",
		},
	});

	const onSubmit = async (data: LoginFormData) => {
		setServerError("");
		try {
			await login(data);
		} catch (err: any) {
			setServerError(err.message || "Invalid email or password.");
		}
	};

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-col gap-1">
				<h1 className="text-2xl font-bold text-dark">Welcome back</h1>
				<p className="text-sm text-dark-muted">
					Log in to manage your active escrow transactions and
					balances.
				</p>
			</div>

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
					or log in with password
				</span>
			</div>

			{serverError && <Alert variant="error">{serverError}</Alert>}

			<form
				onSubmit={handleSubmit(onSubmit)}
				className="flex flex-col gap-4"
			>
				<FieldGroup>
					<Controller
						name="email"
						control={control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel htmlFor="email">Email Address</FieldLabel>
								<Input
									{...field}
									id="email"
									aria-invalid={fieldState.invalid}
									placeholder="you@example.com"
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
								<div className="flex justify-between items-center">
									<FieldLabel htmlFor="password">Password</FieldLabel>
									<Link
										href="/forgot-password"
										className="text-xs text-primary font-medium hover:underline"
									>
										Forgot password?
									</Link>
								</div>
								<InputGroup>
									<InputGroupInput
										{...field}
										type={view ? "text" : "password"}
										id="password"
										aria-invalid={fieldState.invalid}
										placeholder="••••••••"
									/>
									<InputGroupAddon
										align="inline-end"
										onClick={() => setView(!view)}
										className="cursor-pointer transition-all duration-100"
									>
										{view ? <EyeIcon /> : <EyeOffIcon />}
									</InputGroupAddon>
								</InputGroup>
								{fieldState.invalid && (
									<FieldError errors={[fieldState.error]} />
								)}
							</Field>
						)}
					/>
				</FieldGroup>

				<Button
					type="submit"
					size="lg"
					className="w-full mt-2"
					disabled={isLoggingIn}
				>
					{isLoggingIn ? "Logging in..." : "Log In"}
					<ArrowRight className="w-4 h-4 ml-2" />
				</Button>
			</form>

			<p className="text-center text-xs text-dark-muted">
				Don&apos;t have an account yet?{" "}
				<Link
					href="/signup"
					className="text-primary font-semibold hover:underline"
				>
					Sign up
				</Link>
			</p>
		</div>
	);
}
