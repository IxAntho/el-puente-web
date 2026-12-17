import "server-only";

import { randomBytes } from "node:crypto";
import { createServerClient, type CookieMethodsServer, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { adminConfig } from "./config";
import type { Database } from "./database";
import { adminGateway } from "../admin/gateway";
import { securityEvent } from "../security/events";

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
      fetch(input, init) {
        const url = new URL(input instanceof Request ? input.url : input);
        if (url.origin !== config.url) throw new Error("Invalid Supabase origin");
        const requestHeaders = new Headers(init?.headers);
        if (url.pathname.startsWith("/rest/v1/")) requestHeaders.set("x-el-puente-cms-key", config.serverKey);
        return fetch(input, {
          ...init, headers: requestHeaders, cache: "no-store", redirect: "error",
          signal: init?.signal
            ? AbortSignal.any([init.signal, AbortSignal.timeout(8000)])
            : AbortSignal.timeout(8000),
        });
      },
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
  const nonce = randomBytes(18).toString("base64");
  const production = process.env.NODE_ENV === "production";
  const policy = `default-src 'self'; script-src 'self' 'nonce-${nonce}'${production ? "" : " 'unsafe-eval'"}; script-src-attr 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'`;
  function forward() {
    const headers = new Headers(request.headers);
    headers.set("Content-Security-Policy", policy);
    return NextResponse.next({ request: { headers } });
  }
  function protect(response: NextResponse) {
    response.headers.set("Content-Security-Policy", policy);
    response.headers.set("Cache-Control", "private, no-store, max-age=0");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("X-Frame-Options", "DENY");
    if (production && config?.origin.startsWith("https:")) {
      response.headers.set("Strict-Transport-Security", "max-age=31536000");
    }
    return response;
  }
  if (config && !await adminGateway(request.headers)) return protect(new NextResponse(null, { status: 404 }));
  if (request.method === "POST") {
    const site = request.headers.get("sec-fetch-site");
    if (!config || request.headers.get("origin") !== config.origin || (site && site !== "same-origin")) {
      securityEvent("admin_origin_denied");
      return protect(new NextResponse(null, { status: 403 }));
    }
    const length = request.headers.get("content-length");
    if (length !== null && !/^\d+$/.test(length)) return protect(new NextResponse(null, { status: 400 }));
    if (length !== null && Number(length) > 32 * 1024) return protect(new NextResponse(null, { status: 413 }));
    const media = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    const encoding = request.headers.get("content-encoding");
    if (!media || !["multipart/form-data", "application/x-www-form-urlencoded", "text/plain"].includes(media)
      || (encoding && encoding.toLowerCase() !== "identity")) return protect(new NextResponse(null, { status: 415 }));
  }
  let response = forward();
  const authCookies = request.cookies.getAll().some(({ name }) => name.startsWith("sb-") && name.includes("-auth-token"));
  if (!config || !authCookies) return protect(response);

  const supabase = client(config, {
    getAll: () => request.cookies.getAll(),
    setAll(changes, noCacheHeaders) {
      for (const { name, value } of changes) request.cookies.set(name, value);
      const refreshed = forward();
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
  return protect(response);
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
