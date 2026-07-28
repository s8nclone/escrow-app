"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { Field, FieldGroup, FieldLabel } from "../ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { EyeIcon, EyeOffIcon } from "lucide-react";

interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSuccess: () => void;
	title?: string;
	description?: string;
}

export function AuthModal({
	isOpen,
	onClose,
	onSuccess,
	title,
	description,
}: AuthModalProps) {
	const [activeTab, setActiveTab] = useState<"signup" | "login">("signup");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [name, setName] = useState("");
	const [error, setError] = useState("");
	const [viewPassword, setViewPassword] = useState(false);

	const { login, signup, loginWithGoogle, isLoggingIn, isSigningUp } = useAuth();

	const handleSubmit = async (e: React.SubmitEvent) => {
		e.preventDefault();
		setError("");

		try {
			if (activeTab === "signup") {
				if (!name || !email || !password) {
					setError("Please fill in all fields.");
					return;
				}
				await signup({ name, email, password, terms: true });
			} else {
				if (!email || !password) {
					setError("Please enter email and password.");
					return;
				}
				await login({ email, password });
			}
			onSuccess();
			onClose();
		} catch (err: any) {
			setError(err.message || "Authentication failed");
		}
	};

	const handleGoogle = async () => {
		try {
			await loginWithGoogle();
			onSuccess();
			onClose();
		} catch (err: any) {
			setError(err.message || "Google sign in failed");
		}
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			title={title || "Sign in or create account to accept invite"}
		>
			<div className="flex flex-col gap-4">
				{description && (
					<p className="text-xs text-dark-muted">{description}</p>
				)}

				<Tabs
					tabs={[
						{ id: "signup", label: "Create Account" },
						{ id: "login", label: "Log In" },
					]}
					activeTab={activeTab}
					onChange={(tab) => {
						setActiveTab(tab as any);
						setError("");
					}}
				/>

				{error && (
					<div className="p-3 text-xs bg-red-50 text-red-700 border border-red-200 rounded-lg">
						{error}
					</div>
				)}

				<form onSubmit={handleSubmit} className="flex flex-col gap-3">
					<FieldGroup>
						{activeTab === "signup" && (
							<Field>
								<FieldLabel htmlFor="fullname">Full Name</FieldLabel>
								<Input
									id="fullname"
									placeholder="e.g. Jane Doe"
									value={name}
									onChange={(e) => setName(e.target.value)}
									required
								/>
							</Field>
						)}

						<Field>
							<FieldLabel htmlFor="email-address">Email Address</FieldLabel>
							<Input
								id="email-address"
								type="email"
								placeholder="you@example.com"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
							/>
						</Field>

						<Field>
							<FieldLabel htmlFor="password">Password</FieldLabel>
							<InputGroup>
								<InputGroupInput
									type={viewPassword ? "text" : "password"}
									id="password"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									placeholder="••••••••"
									required
								/>
								<InputGroupAddon
									align="inline-end"
									onClick={() => setViewPassword(!viewPassword)}
									className="cursor-pointer transition-all duration-100"
								>
									{viewPassword ? <EyeIcon /> : <EyeOffIcon />}
								</InputGroupAddon>
							</InputGroup>
						</Field>
					</FieldGroup>

					<Button
						type="submit"
						className="w-full mt-2"
						disabled={isLoggingIn || isSigningUp}
					>
						{isLoggingIn || isSigningUp
							? "Processing..."
							: activeTab === "signup"
								? "Create Account & Accept"
								: "Log In & Accept"}
					</Button>
				</form>

				<div className="relative my-2">
					<div className="absolute inset-0 flex items-center">
						<div className="w-full border-t border-border" />
					</div>
					<div className="relative flex justify-center text-xs uppercase">
						<span className="bg-white px-2 text-dark-muted font-medium">
							Or
						</span>
					</div>
				</div>

				<Button
					variant="outline"
					type="button"
					onClick={handleGoogle}
					className="w-full"
				>
					Continue with Google
				</Button>
			</div>
		</Modal>
	);
}
