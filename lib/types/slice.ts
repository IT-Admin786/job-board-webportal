import { Auth, Config, NotificationPreferences } from "@/lib/schemas";

export interface ConfigState extends Config {
  setConfig: (config: Config) => void;
}

export interface AuthState extends Auth {
  setAuth: (auth: Auth) => void;
  isAuthenticated: () => boolean;
  isEmployer: () => boolean;
}

export interface NotificationPreferencesState extends NotificationPreferences {
  setNotificationPreferences: (preferences: NotificationPreferences) => void;
}

export interface AppInitState {
  systemConfig: Config;
  auth: Auth;
  notificationPreferences: NotificationPreferences;
}

export interface AppState {
  systemConfig: ConfigState;
  auth: AuthState;
  notificationPreferences: NotificationPreferencesState;
}
