import { getConfig } from "@/lib/api/system-config";
import { ConfigProvider } from "./config-provider";
import { AppQueryProvider } from "./query-provider";

type AppProviderProps = {
  children: React.ReactNode;
};

export async function AppProvider({ children }: AppProviderProps) {
  const response = await getConfig();
  return (
    <AppQueryProvider>
      <ConfigProvider response={response}>{children}</ConfigProvider>
    </AppQueryProvider>
  );
}
