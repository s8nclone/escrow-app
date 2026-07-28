import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/lib/api/auth";
import { LoginFormData, SignupFormData } from "@/lib/validators/auth";
import { UserRoleChoice } from "@/types";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";

export function useAuth() {
	const queryClient = useQueryClient();
	const router = useRouter();

	const sessionQuery = useQuery({
		queryKey: ["auth", "session"],
		queryFn: () => authApi.getSession(),
		staleTime: 10 * 60 * 1000, // 10 minutes cache
	});

	const signupMutation = useMutation({
		mutationFn: (data: SignupFormData) => authApi.signup(data),
		onSuccess: (session) => {
			queryClient.setQueryData(["auth", "session"], session.user);
			toast.add({
				type: "success",
				description:
					"Account created successfully! Welcome to SecureEscrow.",
			});
			router.push("/onboarding");
		},
		onError: (err: any) => {
			toast.add({
				type: "error",
				description:
					err.message ||
					"Failed to create account. Please try again.",
			});
		},
	});

	const loginMutation = useMutation({
		mutationFn: (data: LoginFormData) => authApi.login(data),
		onSuccess: (session) => {
			queryClient.setQueryData(["auth", "session"], session.user);
			toast.add({
				type: "success",
				description: "Logged in successfully.",
			});
			const searchParams = new URLSearchParams(window.location.search);
			const returnTo = searchParams.get("returnTo") || "/dashboard";
			router.push(returnTo);
		},
		onError: (err: any) => {
			toast.add({
				type: "error",
				description: err.message || "Invalid email or password.",
			});
		},
	});

	const googleAuthMutation = useMutation({
		mutationFn: () => authApi.loginWithGoogle(),
		onSuccess: (session) => {
			queryClient.setQueryData(["auth", "session"], session.user);
			toast.add({
				type: "success",
				description: "Signed in with Google successfully.",
			});
			router.push("/dashboard");
		},
		onError: (err: any) => {
			toast.add({
				type: "error",
				description: err.message || "Google sign in failed.",
			});
		},
	});

	const logoutMutation = useMutation({
		mutationFn: () => authApi.logout(),
		onSuccess: () => {
			queryClient.setQueryData(["auth", "session"], null);
			queryClient.clear();
			toast.add({
				type: "info",
				description: "You have been logged out.",
			});
			router.push("/login");
		},
	});

	const updateRoleMutation = useMutation({
		mutationFn: (role: UserRoleChoice) => authApi.updateUserRole(role),
		onSuccess: (updatedUser) => {
			queryClient.setQueryData(["auth", "session"], updatedUser);
		},
	});

	return {
		user: sessionQuery.data,
		isLoading: sessionQuery.isLoading,
		isLoggedIn: !!sessionQuery.data,
		signup: signupMutation.mutateAsync,
		isSigningUp: signupMutation.isPending,
		login: loginMutation.mutateAsync,
		isLoggingIn: loginMutation.isPending,
		loginWithGoogle: googleAuthMutation.mutateAsync,
		logout: logoutMutation.mutateAsync,
		updateUserRole: updateRoleMutation.mutateAsync,
	};
}
