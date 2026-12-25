import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { LoaderCircle, Power } from "lucide-react";
import toast from "react-hot-toast";
import { api, ApiError } from "@/api/client";
import { getErrorMessage } from "@/api/get-error-message";
import { sessionQuery } from "@/lib/auth";
import { PATHS } from "@/constants/paths";
import { Button } from "@/components/ui/button";

export const LogoutButton = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending } = useMutation({
    mutationFn: async () => {
      try {
        await api("/auth/logout", { method: "POST" });
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return;
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.setQueryData(sessionQuery.queryKey, null);
      navigate(PATHS.LOGIN, { replace: true });
    },
    onError: (error) =>
      toast.error(getErrorMessage(error, "Could not log out")),
  });

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => logout()}
      disabled={isPending}
      aria-label="Log out"
      title="Log out"
    >
      {isPending ? (
        <LoaderCircle className="h-4 w-4 animate-spin" />
      ) : (
        <Power className="h-4 w-4" />
      )}
    </Button>
  );
};
