import { getContactDetails } from "@/lib/api/contact";
import { getConfig } from "@/lib/api/system-config";
import { AppStoreProvider } from "./app-store-provider";
import { NotificationProvider } from "./notification-provider";
import { AppQueryProvider } from "./query-provider";

type AppProviderProps = {
  children: React.ReactNode;
};

export async function AppProvider({ children }: AppProviderProps) {
  const configResponse = await getConfig();
  const userResponse = await getContactDetails();

  return (
    <AppQueryProvider>
      <AppStoreProvider
        key={userResponse.data?.contactId ?? "guest"}
        userResponse={userResponse}
        configResponse={configResponse}
      >
        <NotificationProvider>{children}</NotificationProvider>
      </AppStoreProvider>
    </AppQueryProvider>
  );
}
