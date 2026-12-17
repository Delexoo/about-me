import { createClient } from "npm:@supabase/supabase-js@2";

const ALLOWED = new Set([
  "https://delexo.store",
  "https://www.delexo.store",
  "https://delexoo.github.io",
]);

const PUSH_HOSTS = [
  "fcm.googleapis.com",
  "updates.push.services.mozilla.com",
  "web.push.apple.com",
  "notify.windows.com",
  "wns.windows.com",
];

function cors(origin: string | null) {
  const allow = origin && ALLOWED.has(origin) ? origin : "https://delexo.store";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Headers": "content-type, apikey, authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}

function json(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...cors(origin) },
  });
}

function timingSafeEqual(a: string, b: string) {
  const left = new TextEncoder().encode(a);
  const right = new TextEncoder().encode(b);
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i += 1) diff |= left[i] ^ right[i];
  return diff === 0;
}

function clientIp(req: Request) {
  const cf = (req.headers.get("cf-connecting-ip") || "").trim();
  if (cf) return cf;
  const forwarded = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  if (forwarded) return forwarded;
  return (req.headers.get("x-real-ip") || "").trim();
}

async function sha256Hex(value: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(buf)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function pushEndpointOk(endpoint: string) {
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") return false;
    return PUSH_HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
  } catch (_err) {
    return false;
  }
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "method" }, 405, origin);
  if (!origin || !ALLOWED.has(origin)) return json({ error: "origin" }, 403, origin);

  let body: {
    code?: string;
    subscription?: { endpoint?: string; keys?: { p256dh?: string; auth?: string } };
  };
  try {
    body = await req.json();
  } catch (_err) {
    return json({ error: "body" }, 400, origin);
  }

  const code = String(body.code || "").trim().toUpperCase();
  const expected = String(Deno.env.get("OWNER_PUSH_CODE") || "").trim().toUpperCase();
  if (!expected || !timingSafeEqual(code, expected)) return json({ error: "code" }, 401, origin);

  const endpoint = String(body.subscription?.endpoint || "");
  const p256dh = String(body.subscription?.keys?.p256dh || "");
  const auth = String(body.subscription?.keys?.auth || "");
  if (!pushEndpointOk(endpoint) || p256dh.length < 20 || auth.length < 8) {
    return json({ error: "subscription" }, 400, origin);
  }

  const ip = clientIp(req);
  const ipHash = ip ? await sha256Hex(ip) : null;
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") || "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "",
  );
  const { error } = await supabase.from("owner_phone").upsert({
    id: 1,
    endpoint,
    p256dh,
    auth,
    ip_hash: ipHash,
    updated_at: new Date().toISOString(),
  });
  if (error) return json({ error: "save" }, 500, origin);
  return json({ ok: true }, 200, origin);
});
