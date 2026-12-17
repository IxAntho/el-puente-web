import "server-only";

type SecurityEvent =
  | "admin_gateway_denied" | "admin_origin_denied" | "admin_membership_denied"
  | "admin_login_failed" | "admin_mfa_failed" | "admin_rate_limited" | "admin_write_failed"
  | "admin_logout_incomplete"
  | "quote_rate_limited" | "shared_limits_unavailable";

const windows = new Map<SecurityEvent, { until: number; suppressed: number }>();

export function securityEvent(event: SecurityEvent) {
  const now = Date.now();
  const previous = windows.get(event);
  if (previous && previous.until > now) {
    previous.suppressed++;
    return;
  }
  windows.set(event, { until: now + 30_000, suppressed: 0 });
  console.warn(JSON.stringify({ component: "security", event, suppressedSincePrior: previous?.suppressed ?? 0 }));
}
