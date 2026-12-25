import { queryOptions } from "@tanstack/react-query";
import { api, ApiError } from "@/api/client";

export type Session = {
  id: string;
  email: string;
};

const getSession = async (): Promise<Session | null> => {
  try {
    return await api<Session>("/auth/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
};

export const sessionQuery = queryOptions({
  queryKey: ["session"],
  queryFn: getSession,
  staleTime: 5 * 60 * 1000,
  retry: false,
});
