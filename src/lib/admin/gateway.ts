import "server-only";

import { createRemoteJWKSet, jwtVerify } from "jose";
import { securityEvent } from "../security/events";
import { adminConfig } from "../supabase/config";

let verifier: { issuer: string; keys: ReturnType<typeof createRemoteJWKSet> } | undefined;

export async function adminGateway(headers: Headers) {
  const config = adminConfig();
  if (!config || headers.get("host") !== new URL(config.origin).host) return;
  if (!config.gateway) return { email: undefined };

  const { issuer, audience } = config.gateway;
  const assertion = headers.get("cf-access-jwt-assertion");
  if (!assertion || assertion.length > 8192) {
    securityEvent("admin_gateway_denied");
    return;
  }

  try {
    if (verifier?.issuer !== issuer) {
      verifier = { issuer, keys: createRemoteJWKSet(new URL("/cdn-cgi/access/certs", issuer), {
        timeoutDuration: 2500,
      }) };
    }
    const { payload } = await jwtVerify(assertion, verifier.keys, {
      algorithms: ["RS256"], issuer, audience, requiredClaims: ["exp", "iat", "sub", "email"], maxTokenAge: "12h",
    });
    if (typeof payload.email === "string" && payload.email.length <= 254 && payload.email.includes("@")) {
      return { email: payload.email.toLowerCase() };
    }
  } catch {
    // Token and provider errors are intentionally excluded from logs.
  }
  securityEvent("admin_gateway_denied");
}
