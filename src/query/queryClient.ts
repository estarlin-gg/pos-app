import { QueryClient } from "@tanstack/react-query";

export const isNetworkError = (error: unknown): boolean =>
  error instanceof Error &&
  (error.message.includes("network") ||
    error.message.includes("offline") ||
    error.message.includes("Failed to fetch") ||
    error.message.includes("NetworkError") ||
    error.message.includes("network request failed") ||
    error.message.includes("timeout"));

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: (failureCount, error) => {
        if (isNetworkError(error)) return failureCount < 3;
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: (failureCount, error) => {
        if (isNetworkError(error)) return failureCount < 2;
        return failureCount < 1;
      },
    },
  },
});
