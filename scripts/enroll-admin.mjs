import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { createClient } from "@supabase/supabase-js";

function publishableKey(key) {
  if (typeof key !== "string") return false;
  if (/^sb_publishable_[a-zA-Z0-9_-]+$/.test(key)) return true;
  try {
    const claims = /^[\w-]+\.([\w-]+)\.[\w-]+$/.exec(key)?.[1];
    return !!claims && JSON.parse(Buffer.from(claims, "base64url").toString()).role === "anon";
  } catch {
    return false;
  }
}

async function provision() {
  const { SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key } = process.env;
  const origin = url && URL.canParse(url) ? new URL(url) : undefined;
  const loopback = origin && ["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname);
  if (!process.stdin.isTTY || !process.stdout.isTTY || !origin || !publishableKey(key)
    || origin.href !== `${origin.origin}/`
    || (origin.protocol !== "https:" && !(loopback && origin.protocol === "http:"))) {
    throw new Error("Set the Supabase URL and publishable key and run from a private interactive terminal.");
  }

  let muted = false;
  const output = new Writable({
    write(chunk, _encoding, callback) {
      if (!muted) process.stdout.write(chunk);
      callback();
    },
  });
  const terminal = createInterface({ input: process.stdin, output, terminal: true });
  const client = createClient(origin.origin, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, options) => fetch(input, { ...options, redirect: "error", signal: AbortSignal.timeout(8000) }) },
  });

  async function hiddenQuestion(prompt) {
    process.stdout.write(prompt);
    muted = true;
    try {
      return await terminal.question("");
    } finally {
      muted = false;
      process.stdout.write("\n");
    }
  }

  try {
    process.stdout.write(`Supabase project: ${origin.origin}\n`);
    if (await terminal.question("Type CONFIRM after checking the project and your identity: ") !== "CONFIRM") {
      throw new Error("Enrollment cancelled.");
    }
    const email = (await terminal.question("Provisioned administrator email: ")).trim();
    const password = await hiddenQuestion("Password: ");
    const login = await client.auth.signInWithPassword({ email, password });
    if (login.error || !login.data.user) throw new Error("Could not authenticate the provisioned account.");

    const existing = await client.auth.mfa.listFactors();
    if (existing.error || !existing.data) throw new Error("Could not read the available authenticators.");
    if (existing.data.totp.length > 1) throw new Error("Have the owner resolve multiple verified factors before continuing.");

    let factorId = existing.data.totp[0]?.id;
    if (!factorId) {
      for (const factor of existing.data.all) {
        if (factor.factor_type === "totp" && factor.status === "unverified") {
          const removal = await client.auth.mfa.unenroll({ factorId: factor.id });
          if (removal.error) throw new Error("Could not clear an incomplete enrollment.");
        }
      }
      const enrollment = await client.auth.mfa.enroll({ factorType: "totp", issuer: "El Puente", friendlyName: "El Puente Admin" });
      if (enrollment.error || !enrollment.data?.totp) throw new Error("Could not enroll the authenticator.");
      factorId = enrollment.data.id;
      process.stdout.write("Enter this key in your TOTP authenticator, then clear the terminal history view.\n");
      process.stdout.write(enrollment.data.totp.secret + "\n");
    }

    const code = (await hiddenQuestion("Current six-digit authenticator code: ")).trim();
    if (!/^\d{6}$/.test(code)) throw new Error("Enter a six-digit authenticator code.");
    const verification = await client.auth.mfa.challengeAndVerify({ factorId, code });
    if (verification.error) throw new Error("Authenticator verification failed.");
    process.stdout.write(`Verified user UUID: ${login.data.user.id}\nApproved factor UUID: ${factorId}\n`);
    process.stdout.write("Send only these UUIDs to the owner for approval.\n");
  } finally {
    try { await client.auth.signOut({ scope: "local" }); } finally { terminal.close(); }
  }
}

provision().catch(error => {
  // Provider response data and credentials must stay out of diagnostics.
  process.stderr.write((error instanceof Error ? error.message : "Enrollment failed.") + "\n");
  process.exitCode = 1;
});
