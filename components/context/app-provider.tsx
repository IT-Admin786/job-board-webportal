import { getConfig } from "@/lib/api/system-config";
import { AppStoreProvider } from "./config-provider";
import { AppQueryProvider } from "./query-provider";

type AppProviderProps = {
  children: React.ReactNode;
};

export async function AppProvider({ children }: AppProviderProps) {
  const response = await getConfig();
  return (
    <AppQueryProvider>
      <AppStoreProvider response={response}>{children}</AppStoreProvider>
    </AppQueryProvider>
  );
}
