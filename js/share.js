// Delexo share: the QR and link window opened from the Links view.
const SHARE_URL = "https://delexo.store/";
const SHARE_TITLE = "delexo";
const SHARE_TEXT = "Just a simple portfolio.";

let shareOpen = false;
let shareCopied = false;
let shareCopyTimer = 0;
let shareQrMarkup = "";

function buildShareQr() {
  if (shareQrMarkup) return shareQrMarkup;
  if (typeof qrcode !== "function") return "";
  // Type 0 picks the smallest QR version that fits; medium error correction.
  const qr = qrcode(0, "M");
  qr.addData(SHARE_URL);
  qr.make();
  shareQrMarkup = qr.createSvgTag(6, 2, "QR code for delexo.store", "delexo.store");
  return shareQrMarkup;
}

function paintShare() {
  const modal = document.getElementById("share-modal");
  if (!modal) return;
  const t = copy[lang];
  document.getElementById("share-title").textContent = t.shareTitle;
  document.getElementById("share-copy").textContent = shareCopied ? t.shareCopied : t.shareCopy;
  const native = document.getElementById("share-native");
  native.textContent = t.shareNative;
  native.hidden = typeof navigator.share !== "function";
  const qrEl = document.getElementById("share-qr");
  const markup = buildShareQr();
  if (qrEl.dataset.ready !== "1" && markup) {
    qrEl.innerHTML = markup;
    qrEl.dataset.ready = "1";
  }
  document.getElementById("share-close").setAttribute("aria-label", t.close);
  const backdrop = modal.querySelector(".share-modal__backdrop");
  if (backdrop) backdrop.setAttribute("aria-label", t.close);
}

function setShareOpen(next) {
  const modal = document.getElementById("share-modal");
  if (!modal) return;
  shareOpen = next;
  if (next) stopProgress();
  else scheduleAuto();
  if (next) {
    paintShare();
    modal.hidden = false;
    window.requestAnimationFrame(() => {
      if (!shareOpen) return;
      modal.classList.add("is-open");
    });
    document.documentElement.classList.add("share-open");
    document.getElementById("share-close").focus();
    return;
  }
  modal.classList.remove("is-open");
  document.documentElement.classList.remove("share-open");
  shareCopied = false;
  window.setTimeout(() => {
    if (!shareOpen) modal.hidden = true;
  }, 380);
}

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText(SHARE_URL);
  } catch (err) { /* clipboard blocked: the link is still visible */ }
  shareCopied = true;
  paintShare();
  window.clearTimeout(shareCopyTimer);
  shareCopyTimer = window.setTimeout(() => {
    shareCopied = false;
    paintShare();
  }, 1800);
}

async function shareNative() {
  if (typeof navigator.share !== "function") return;
  try {
    await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url: SHARE_URL });
  } catch (err) { /* dismissed by the user */ }
}
