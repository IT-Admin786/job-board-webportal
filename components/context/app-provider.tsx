import { getEmployerDetails } from "@/lib/api/employer-session";
import { getConfig } from "@/lib/api/system-config";
import { AppStoreProvider } from "./app-store-provider";
import { AppQueryProvider } from "./query-provider";

type AppProviderProps = {
  children: React.ReactNode;
};

export async function AppProvider({ children }: AppProviderProps) {
  const [configResponse, employerResponse] = await Promise.all([
    getConfig(),
    getEmployerDetails(),
  ]);

  return (
    <AppQueryProvider>
      <AppStoreProvider
        employerResponse={employerResponse}
        configResponse={configResponse}
      >
        {children}
      </AppStoreProvider>
    </AppQueryProvider>
  );
}
