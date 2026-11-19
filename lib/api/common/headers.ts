"use server";

import { cookies } from "next/headers";

import { AUTH_COOKIE_NAMES } from "@/lib/constants";
import { Header } from "@/lib/types";

const getHeaders = async (
  customHeaders: Record<string, string> | undefined = undefined,
): Promise<Header> => {
  const cookieStore = await cookies();
  const jwtCookies = AUTH_COOKIE_NAMES.map((name) => cookieStore.get(name));

  let cookie = "";

  jwtCookies.forEach((jwtCookie) => {
    if (jwtCookie) {
      cookie += `${jwtCookie?.name}=${jwtCookie?.value};`;
    }
  });

  if (customHeaders)
    return {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: cookie,
        ...customHeaders,
      },
      credentials: "include",
    };

  return {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Cookie: cookie,
    },
    credentials: "include",
  };
};

export default getHeaders;
