import { createClient } from "npm:@supabase/supabase-js@2";
import * as webpush from "jsr:@negrel/webpush@0.5.0";

type PhoneRow = {
  endpoint: string;
  p256dh: string;
  auth: string;
  ip_hash: string | null;
};

let serverPromise: Promise<webpush.ApplicationServer> | null = null;

function timingSafeEqual(a: string, b: string) {
  const left = new TextEncoder().encode(a);
  const right = new TextEncoder().encode(b);
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i += 1) diff |= left[i] ^ right[i];
  return diff === 0;
}

function visitCopy(label: string, source: string) {
  const place = label.replace(/\s+/g, " ").trim();
  const src = source.replace(/\s+/g, " ").trim();
  const named = src && !/^direct \/ app/i.test(src) && !/^other \(/i.test(src);
  const body = named
    ? `A first-time visitor from ${place} opened your portfolio from ${src}.`
    : `A first-time visitor from ${place} is looking through your portfolio.`;
  return {
    title: "New visitor",
    body,
    url: "https://delexo.store/",
  };
}

async function appServer() {
  if (!serverPromise) {
    serverPromise = (async () => {
      const vapidKeys = await webpush.importVapidKeys({
        publicKey: JSON.parse(Deno.env.get("VAPID_PUBLIC_JWK") || "{}"),
        privateKey: JSON.parse(Deno.env.get("VAPID_PRIVATE_JWK") || "{}"),
      });
      return webpush.ApplicationServer.new({
        contactInformation: "mailto:teambrilliantt@hotmail.com",
        vapidKeys,
      });
    })();
  }
  return serverPromise;
}

function isGone(err: unknown) {
  if (!err || typeof err !== "object") return false;
  const gone = err as { isGone?: () => boolean; response?: { status?: number } };
  if (typeof gone.isGone === "function" && gone.isGone()) return true;
  const status = gone.response?.status;
  return status === 404 || status === 410;
}

Deno.serve(async (req) => {
  try {
  if (req.method !== "POST") return new Response("method", { status: 405 });
  const secret = req.headers.get("x-notify-secret") || "";
  const expected = Deno.env.get("NOTIFY_SECRET") || "";
  if (!expected || !timingSafeEqual(secret, expected)) return new Response("no", { status: 401 });

  let body: { label?: string; source?: string; ip_hash?: string };
  try {
    body = await req.json();
  } catch (_err) {
    return new Response("body", { status: 400 });
  }

  const label = String(body.label || "").slice(0, 80);
  const source = String(body.source || "").slice(0, 80);
  const ipHash = String(body.ip_hash || "");
  if (!label) return new Response("label", { status: 400 });

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") || "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "",
  );
  const { data, error } = await supabase
    .from("owner_phone")
    .select("endpoint,p256dh,auth,ip_hash")
    .eq("id", 1)
    .maybeSingle();
  if (error || !data) return new Response(null, { status: 204 });
  const phone = data as PhoneRow;
  if (ipHash && phone.ip_hash && ipHash === phone.ip_hash) return new Response(null, { status: 204 });

  try {
    const server = await appServer();
    await server.subscribe({
      endpoint: phone.endpoint,
      keys: { p256dh: phone.p256dh, auth: phone.auth },
    }).pushTextMessage(JSON.stringify(visitCopy(label, source)), { ttl: 60 * 60 * 12 });
  } catch (err) {
    if (isGone(err)) await supabase.from("owner_phone").delete().eq("id", 1);
    return new Response("push", { status: 502 });
  }
  return new Response("ok", { status: 200 });
  } catch (_err) {
    return new Response("error", { status: 500 });
  }
});
