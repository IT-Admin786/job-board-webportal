import { Auth, Config } from "@/lib/schemas";

export interface ConfigState extends Config {
  setConfig: (config: Config) => void;
}

export interface AuthState extends Auth {
  setAuth: (auth: Auth) => void;
  isAuthenticated: () => boolean;
  isEmployer: () => boolean;
}

export interface AppInitState {
  systemConfig: Config;
  auth: Auth;
}

export interface AppState {
  systemConfig: ConfigState;
  auth: AuthState;
}
