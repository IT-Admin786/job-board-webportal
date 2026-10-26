import { configInitialState } from "@/lib/constants";
import { Config, configSchema } from "@/lib/schemas";
import { ApiConfig } from "@/lib/schemas/system-config";
import { debugLog } from "@/lib/utils";

type ParseResponseIntoStateOptions = {
  configResponse: ApiPaginationResponse<ApiConfig[]>;
};

type ParseConfigResponseIntoStateReturn = Config;

type ParseResponseIntoStateReturn = {
  configData: ParseConfigResponseIntoStateReturn;
};

export function parseResponseIntoState({
  configResponse,
}: ParseResponseIntoStateOptions): ParseResponseIntoStateReturn {
  const configData = parseConfigResponseIntoState(configResponse);

  return { configData };
}

function parseConfigResponseIntoState(
  response: ApiPaginationResponse<ApiConfig[]>,
): ParseConfigResponseIntoStateReturn {
  if (response.data) {
    const configList = response.data;

    const {
      data: configData,
      success,
      error,
    } = configSchema.safeParse(
      Object.fromEntries(
        configList.map((c) => {
          let value: boolean | string | number = c.configValue;

          switch (c.inputType) {
            case "boolean":
              value = value === "true";
              break;
            case "number":
              value = Number(value);
              break;
          }

          return [c.configKey.trim(), value];
        }),
      ),
    );

    if (success) {
      return configData;
    } else {
      debugLog.error(
        "Failed to parse config state returned from the backend: ",
        error,
      );
    }
  }
  return configInitialState;
}
