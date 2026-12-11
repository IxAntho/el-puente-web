import "server-only";

import { createServerClient, type CookieMethodsServer, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { adminConfig } from "./config";
import type { Database } from "./database";

type AdminConfig = NonNullable<ReturnType<typeof adminConfig>>;

function adminCookie(config: AdminConfig, options: CookieOptions): CookieOptions {
  return {
    ...options,
    httpOnly: true,
    sameSite: "strict",
    secure: config.origin.startsWith("https:"),
    path: "/admin",
    maxAge: options.maxAge === 0 ? 0 : undefined,
  };
}

function client(config: AdminConfig, storage: CookieMethodsServer) {
  return createServerClient<Database>(config.url, config.key, {
    cookies: storage,
    global: {
      fetch: (input, init) => fetch(input, {
        ...init,
        cache: "no-store",
        signal: init?.signal
          ? AbortSignal.any([init.signal, AbortSignal.timeout(8000)])
          : AbortSignal.timeout(8000),
      }),
    },
  });
}

export async function createAdminClient() {
  const config = adminConfig();
  if (!config) return undefined;
  const jar = await cookies();
  return client(config, {
    getAll: () => jar.getAll(),
    setAll(changes) {
      // Server Components only read cookies. Proxy refreshes them before rendering.
      try {
        for (const { name, value, options } of changes) jar.set(name, value, adminCookie(config, options));
      } catch {}
    },
  });
}

export async function refreshAdminSession(request: NextRequest) {
  const config = adminConfig();
  let response = NextResponse.next({ request });
  const authCookies = request.cookies.getAll().some(({ name }) => name.startsWith("sb-") && name.includes("-auth-token"));
  if (!config || !authCookies) return response;

  const supabase = client(config, {
    getAll: () => request.cookies.getAll(),
    setAll(changes, noCacheHeaders) {
      for (const { name, value } of changes) request.cookies.set(name, value);
      const refreshed = NextResponse.next({ request });
      for (const cookie of response.cookies.getAll()) refreshed.cookies.set(cookie);
      for (const { name, value, options } of changes) refreshed.cookies.set(name, value, adminCookie(config, options));
      for (const [name, value] of Object.entries(noCacheHeaders)) refreshed.headers.set(name, value);
      response = refreshed;
    },
  });

  try {
    await supabase.auth.getClaims();
  } catch {
    // Authorization still runs at the page, action and database layers.
  }
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export async function clearAdminCookies() {
  const config = adminConfig();
  if (!config) return;
  const jar = await cookies();
  for (const { name } of jar.getAll()) {
    if (name.startsWith("sb-") && name.includes("-auth-token")) {
      jar.set(name, "", adminCookie(config, { maxAge: 0 }));
    }
  }
}
