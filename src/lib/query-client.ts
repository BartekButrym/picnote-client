import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ApiError } from "@/api/client";
import { PATHS } from "@/constants/paths";
import { sessionQuery } from "@/lib/auth";

const handleUnauthorized = async (error: unknown) => {
  if (!(error instanceof ApiError) || error.status !== 401) return;

  if (!queryClient.getQueryData(sessionQuery.queryKey)) return;

  queryClient.setQueryData(sessionQuery.queryKey, null);
  toast.error("Your session has expired. Please log in again.", {
    id: "session-expired",
  });

  const { router } = await import("@/routes/routes");
  await router.navigate(PATHS.LOGIN, { replace: true });
};

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleUnauthorized }),
  mutationCache: new MutationCache({ onError: handleUnauthorized }),
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status < 500) return false;
        return failureCount < 2;
      },
    },
  },
});
