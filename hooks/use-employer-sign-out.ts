import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { signOutEmployer } from "@/lib/api";
import { PATHS } from "@/lib/constants";
import { getApiMessage } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

export function useEmployerSignOut() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setAuth = useAuth({ key: "setAuth" });
  const [isSigningOut, setIsSigningOut] = useState(false);

  const signOut = async () => {
    setIsSigningOut(true);
    const response = await signOutEmployer();
    setIsSigningOut(false);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }

    await queryClient.cancelQueries();
    queryClient.clear();
    setAuth({ contact: null });
    toast.success(getApiMessage(response));
    router.replace(PATHS.HOME);
    router.refresh();
  };

  return { signOut, isSigningOut };
}
