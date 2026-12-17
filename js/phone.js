// Register the home-screen app on this phone as the only visit-alert device.
const PHONE_VAPID_PUBLIC = "BHhVjEfQj3UGVbVYjJK70XUp08CfEJgJ_laQ9Tz1WK0l_AOeY_0S36hkoTTVS0q8sYRXhGdhDLhKw1MnvSRIqhU";
const PHONE_REGISTER_URL = "https://mvvvfsqcwrjnurqbrxii.supabase.co/functions/v1/register-phone";

function phoneInstalled() {
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const handheld = window.matchMedia("(max-width: 980px)").matches || /iPhone|iPad|Android/i.test(navigator.userAgent || "");
  return standalone && handheld;
}

function urlBase64ToBytes(value) {
  const padded = value + "=".repeat((4 - (value.length % 4)) % 4);
  const raw = atob(padded.replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) out[i] = raw.charCodeAt(i);
  return out;
}

function setPhoneStatus(text, ok) {
  const status = document.getElementById("phone-status");
  if (!status) return;
  status.textContent = text || "";
  status.classList.toggle("is-ok", !!ok);
}

function openPhoneSheet() {
  const sheet = document.getElementById("phone-sheet");
  if (!sheet || !phoneInstalled()) return;
  sheet.hidden = false;
  window.requestAnimationFrame(() => sheet.classList.add("is-open"));
  const input = document.getElementById("phone-code");
  if (input) window.setTimeout(() => input.focus(), 60);
}

function closePhoneSheet() {
  const sheet = document.getElementById("phone-sheet");
  if (!sheet) return;
  sheet.classList.remove("is-open");
  window.setTimeout(() => {
    if (!sheet.classList.contains("is-open")) sheet.hidden = true;
  }, 280);
}

async function registerPhone(code) {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    throw new Error("This phone cannot receive alerts yet.");
  }
  const ready = await navigator.serviceWorker.ready;
  const permission = await Notification.requestPermission();
  if (permission !== "granted") throw new Error("Alerts are off for this app.");
  const existing = await ready.pushManager.getSubscription();
  const subscription = existing || await ready.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToBytes(PHONE_VAPID_PUBLIC),
  });
  const res = await fetch(PHONE_REGISTER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, subscription: subscription.toJSON() }),
  });
  if (res.status === 401) throw new Error("That code does not match.");
  if (!res.ok) throw new Error("This phone could not be registered.");
}

function bindPhone() {
  const sheet = document.getElementById("phone-sheet");
  const form = document.getElementById("phone-form");
  if (!sheet || !form || PHONE_VAPID_PUBLIC.indexOf("__") === 0) return;
  let taps = [];
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-phone-close]")) {
      closePhoneSheet();
      return;
    }
    if (!event.target.closest(".title-verified") || !phoneInstalled()) return;
    const now = Date.now();
    taps = taps.filter((at) => now - at < 2500);
    taps.push(now);
    if (taps.length < 5) return;
    taps = [];
    openPhoneSheet();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePhoneSheet();
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.getElementById("phone-code");
    const submit = form.querySelector("button[type=submit]");
    const code = (input && input.value || "").trim();
    if (!code) {
      setPhoneStatus("Enter the code for this phone.");
      return;
    }
    if (submit) submit.disabled = true;
    setPhoneStatus("Registering this phone…");
    try {
      await registerPhone(code);
      setPhoneStatus("This phone is registered. New visitors will alert here.", true);
      try { localStorage.setItem("delexo-phone-registered", "1"); } catch (err) { /* ignore */ }
    } catch (err) {
      setPhoneStatus(err && err.message ? err.message : "This phone could not be registered.");
    } finally {
      if (submit) submit.disabled = false;
    }
  });
}

bindPhone();
