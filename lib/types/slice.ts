import { Config } from "@/lib/schemas";

export interface ConfigState extends Config {
  initializeConfig: (config: Config) => void;
}

export type AppInitState = Config;

export type AppState = ConfigState;
