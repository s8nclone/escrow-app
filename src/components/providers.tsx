"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, ReactNode, useEffect } from "react";
import { ToastContainer } from "@/components/ui/toast-container";
import { useUIStore } from "@/store/useUIStore";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

export function Providers({ children }: { children: ReactNode }) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						staleTime: 5 * 60 * 1000,
						refetchOnWindowFocus: false,
						retry: 1,
					},
				},
			}),
	);

	const setIsOnline = useUIStore((state) => state.setIsOnline);

	useEffect(() => {
		function handleOnline() {
			setIsOnline(true);
		}
		function handleOffline() {
			setIsOnline(false);
		}

		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);

		// Unregister any stale service workers in development to prevent chunk timeout errors
		if (
			process.env.NODE_ENV === "development" &&
			typeof window !== "undefined" &&
			"serviceWorker" in navigator
		) {
			navigator.serviceWorker.getRegistrations().then((registrations) => {
				for (const registration of registrations) {
					registration.unregister();
				}
			});
		}

		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, [setIsOnline]);

	return (
		<QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {children}
        <ToastContainer />
        <Toaster />
      </TooltipProvider>
		</QueryClientProvider>
	);
}
