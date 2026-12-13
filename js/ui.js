// Delexo ui: view painters for identity, actions, links, notes and the discord card.
function paintLang() {
  const el = document.getElementById("lang");
  el.setAttribute("role", "group");
  el.setAttribute("aria-label", text("language"));
  el.innerHTML = `
    <button type="button" data-lang="en" class="${lang === "en" ? "is-on" : ""}" aria-pressed="${lang === "en"}">EN</button>
    <span aria-hidden="true">/</span>
    <button type="button" data-lang="es" class="${lang === "es" ? "is-on" : ""}" aria-pressed="${lang === "es"}">ES</button>
  `;
}

function paintIdentity() {
  const project = projects[index];
  const title = document.getElementById("title");
  const nextTitle = view === "project" ? project.name : "delexo";
  const verified = view !== "project";
  const titleKey = `${nextTitle}|${verified ? "v" : ""}`;
  if (title && title.dataset.key !== titleKey) {
    title.dataset.key = titleKey;
    const already = verified && title.querySelector(".title-verified") && title.textContent.trim() === nextTitle;
    if (!already) {
      title.innerHTML = verified
        ? `${esc(nextTitle)}<img class="title-verified" src="assets/verified.webp" alt="" width="34" height="34" decoding="async" />`
        : esc(nextTitle);
    }
    if (booted && motionOk) {
      title.classList.remove("swap");
      void title.offsetWidth;
      title.classList.add("swap");
    }
  }
  const role = document.getElementById("role");
  if (role) {
    role.hidden = true;
    role.textContent = "";
  }
}


function interactionSlug(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "item";
}

function trackInteraction(slug, category, label) {
  if (!slug || !category || !label) return;
  try {
    fetch(`${profileLocationsApi.url}/rest/v1/rpc/track_interaction`, {
      method: "POST",
      keepalive: true,
      cache: "no-store",
      headers: {
        apikey: profileLocationsApi.key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_slug: slug,
        p_category: category,
        p_label: label,
      }),
    }).catch(() => {});
  } catch (err) { /* ignore */ }
}

function socialLinks() {
  return socials.map((item) => {
    const label = item[lang];
    const enLabel = item.en || label;
    const track = ` data-track-cat="links" data-track-slug="links:${esc(interactionSlug(enLabel))}" data-track-label="${esc(enLabel)}"`;
    const graphic = item.src
      ? `<img src="${item.src}" alt="" draggable="false" data-drop="self" />`
      : icon(item.icon);
    if (item.share) {
      return `<button type="button" class="icon-btn" data-share="1"${track} aria-haspopup="dialog" aria-controls="share-modal" aria-label="${esc(label)}">${graphic}${tip(label)}</button>`;
    }
    const external = item.href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
    const dl = item.download ? ` download="${esc(item.download)}"` : "";
    return `<a class="icon-btn" href="${esc(item.href)}"${external}${dl}${track} aria-label="${esc(label)}">${graphic}${tip(label)}</a>`;
  }).join("");
}

function releaseClusterActionToggles() {
  setClusterActionToggles(false, false);
}

function setClusterActionToggles(profileOn, socialsOn) {
  if (view === "project") return;
  const actions = document.getElementById("actions");
  if (!actions) return;
  const profileBtn = actions.querySelector("[data-go='profile']");
  const socialBtn = actions.querySelector("[data-go='socials']");
  if (profileBtn) {
    profileBtn.classList.toggle("is-on", profileOn);
    profileBtn.setAttribute("aria-pressed", String(profileOn));
  }
  if (socialBtn) {
    socialBtn.classList.toggle("is-on", socialsOn);
    socialBtn.setAttribute("aria-pressed", String(socialsOn));
  }
}

function paintActions() {
  const actions = document.getElementById("actions");
  const t = copy[lang];
  const onProfile = view === "profile" || view === "skills" || view === "certs" || view === "stack";

  if (view === "project") {
    const key = `project|${lang}|${index}`;
    if (key === actionKey) return;
    actionKey = key;
    const project = projects[index];
    const pSlug = interactionSlug(project.name);
    const repo = project.repo
      ? `<a class="icon-btn" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer" data-track-cat="project" data-track-slug="project:${esc(pSlug)}:github" data-track-label="${esc(project.name)} · GitHub" aria-label="GitHub">${githubMark}${tip("GitHub")}</a>`
      : "";
    const youtube = project.youtube
      ? `<a class="icon-btn" href="${esc(project.youtube)}" target="_blank" rel="noopener noreferrer" data-track-cat="project" data-track-slug="project:${esc(pSlug)}:youtube" data-track-label="${esc(project.name)} · YouTube" aria-label="YouTube">${youtubeMark}${tip("YouTube")}</a>`
      : "";
    actions.className = booted && motionOk ? "actions fresh" : "actions";
    actions.innerHTML = `
      <button type="button" class="icon-btn" data-go="home" aria-label="${esc(t.back)}">${icon("back")}${tip(t.back)}</button>
      <a class="icon-btn" href="${esc(project.href)}" target="_blank" rel="noopener noreferrer" data-track-cat="project" data-track-slug="project:${esc(pSlug)}:website" data-track-label="${esc(project.name)} · Website" aria-label="${esc(t.open)}">${icon("external")}${tip(t.open)}</a>
      ${repo}
      ${youtube}
    `;
    paintSocialRow();
    return;
  }

  const key = `home|${lang}`;
  if (actionKey !== key) {
    actionKey = key;
    actions.className = "actions";
    actions.innerHTML = `
      <button type="button" class="icon-btn" data-go="profile" aria-label="${esc(t.profile)}">${icon("person")}${tip(t.profile)}</button>
      <button type="button" class="icon-btn" data-go="socials" aria-label="${esc(t.socials)}">${icon("link")}${tip(t.socials)}</button>
      <a class="icon-btn" href="${esc(stripeHref)}" target="_blank" rel="noopener noreferrer" data-track-cat="support" data-track-slug="support:support" data-track-label="Support" aria-label="${esc(t.support)}">${icon("support")}${tip(t.support)}</a>
    `;
  }
  const profileBtn = actions.querySelector("[data-go='profile']");
  const socialBtn = actions.querySelector("[data-go='socials']");
  profileBtn.classList.toggle("is-on", onProfile);
  profileBtn.setAttribute("aria-pressed", String(onProfile));
  socialBtn.classList.toggle("is-on", view === "socials");
  socialBtn.setAttribute("aria-pressed", String(view === "socials"));
  paintSocialRow();
}

let socialKey = "";
let socialTimer = 0;

function collapseClusterBlock(el, ms) {
  if (!el || el.hidden) return;
  const duration = Math.max(280, ms || 520);
  el.style.overflow = "hidden";
  el.style.height = `${el.scrollHeight}px`;
  el.style.opacity = "1";
  void el.offsetHeight;
  el.style.transition =
    `height ${duration}ms cubic-bezier(0.22, 1, 0.36, 1), ` +
    `opacity ${Math.round(duration * 0.75)}ms ease, ` +
    `margin ${duration}ms cubic-bezier(0.22, 1, 0.36, 1), ` +
    `padding ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`;
  el.style.height = "0px";
  el.style.opacity = "0";
  el.style.marginTop = "0px";
  el.style.marginBottom = "0px";
  el.style.paddingTop = "0px";
  el.style.paddingBottom = "0px";
}

function clearClusterBlockInline(el) {
  if (!el) return;
  el.style.overflow = "";
  el.style.height = "";
  el.style.opacity = "";
  el.style.transition = "";
  el.style.marginTop = "";
  el.style.marginBottom = "";
  el.style.paddingTop = "";
  el.style.paddingBottom = "";
}

function dismissAboutContent(ms) {
  const lower = document.getElementById("lower");
  const more = document.getElementById("more");
  if (!lower.textContent.trim() || more.hidden) return false;
  lower.classList.remove("fresh", "is-swap-in");
  more.classList.remove("is-swap-in");
  lower.classList.add("is-out");
  more.classList.add("is-out");
  // Phones pass a duration to ease the height collapse; desktop keeps the sink-only exit.
  if (ms) {
    collapseClusterBlock(lower, ms);
    collapseClusterBlock(more, ms);
  }
  return true;
}

function dismissSocialRow() {
  const row = document.getElementById("social-row");
  if (!row || row.hidden) return false;
  clearTimeout(socialTimer);
  row.classList.remove("is-in");
  void row.offsetWidth;
  row.classList.add("is-out");
  return true;
}

function resetSocialRowLayout(row) {
  const el = row || document.getElementById("social-row");
  if (!el) return;
  el.style.position = "";
  el.style.left = "";
  el.style.top = "";
  el.style.width = "";
  el.style.margin = "";
  el.style.marginTop = "";
  el.style.zIndex = "";
  el.style.opacity = "";
  el.style.pointerEvents = "";
  el.style.transform = "";
  el.style.transition = "";
  el.style.overflow = "";
  el.style.maxHeight = "";
  delete el.dataset.collapsing;
}

function hideSocialRow(row) {
  const el = row || document.getElementById("social-row");
  if (!el) return;
  clearTimeout(socialTimer);
  // Hide before clearing is-out so the sink animation never snaps back to visible.
  el.hidden = true;
  el.classList.remove("is-out", "is-in");
  resetSocialRowLayout(el);
}

function revealMobileSocialRow() {
  document.body.classList.remove("is-socials-await");
  const row = document.getElementById("social-row");
  if (!row || view !== "socials") return;
  resetSocialRowLayout(row);
  row.classList.remove("is-out");
  row.hidden = false;
  if (!motionOk) return;
  void row.offsetWidth;
  row.classList.add("is-in");
}

function revealSocialRow(animated, forceReplay) {
  const row = document.getElementById("social-row");
  if (!row || view !== "socials") return;
  clearTimeout(socialTimer);
  clearClusterBlockInline(row);
  resetSocialRowLayout(row);
  row.classList.remove("is-out");
  row.hidden = false;
  if (!animated || !booted || !motionOk) return;
  if (window.innerWidth <= 980 && document.body.classList.contains("is-socials-await")) {
    row.classList.remove("is-in");
    return;
  }
  if (!forceReplay && row.classList.contains("is-in")) return;
  row.classList.remove("is-in");
  void row.offsetWidth;
  row.classList.add("is-in");
}

function paintSocialRow() {
  const row = document.getElementById("social-row");
  if (!row) return;
  if (socialKey !== lang) {
    socialKey = lang;
    row.innerHTML = socialLinks();
  }
  const show = view === "socials";
  if (show) {
    clearTimeout(socialTimer);
    resetSocialRowLayout(row);
    row.classList.remove("is-out");
    row.hidden = false;
    if (clusterClosing || clusterSwitching || clusterHold) return;
    revealSocialRow(true);
    return;
  }
  // Outside Links, always hard-hide. Never leave a fading/fixed row over project UI.
  if (clusterClosing || clusterSwitching) return;
  clearTimeout(socialTimer);
  hideSocialRow(row);
}

let noteExpandCleanup = null;

function clearNoteExpandAnim(body) {
  if (noteExpandCleanup) {
    noteExpandCleanup();
    noteExpandCleanup = null;
  }
  if (!body) return;
  body.style.height = "";
  body.style.overflow = "";
  body.style.transition = "";
}

function toggleNoteExpand(note) {
  const body = note && note.querySelector(".note-body");
  const btn = note && note.querySelector(".note-more");
  if (!body || !btn) return;
  const expanding = !note.classList.contains("is-expanded");
  if (!motionOk) {
    clearNoteExpandAnim(body);
    note.classList.toggle("is-expanded", expanding);
    syncNoteExpand(note);
    return;
  }
  const startHeight = body.getBoundingClientRect().height;
  clearNoteExpandAnim(body);
  const t = copy[lang];
  let endHeight = startHeight;
  if (expanding) {
    note.classList.add("is-expanded");
    body.classList.remove("is-clamped");
    btn.hidden = false;
    btn.textContent = t.seeLess;
    btn.setAttribute("aria-expanded", "true");
    endHeight = body.scrollHeight;
  } else {
    body.classList.add("is-clamped");
    endHeight = body.getBoundingClientRect().height;
    body.classList.remove("is-clamped");
    note.classList.remove("is-expanded");
    btn.hidden = false;
    btn.textContent = t.seeMore;
    btn.setAttribute("aria-expanded", "false");
  }
  if (Math.abs(endHeight - startHeight) < 1) {
    body.classList.toggle("is-clamped", !expanding);
    return;
  }
  body.style.overflow = "hidden";
  body.style.height = `${startHeight}px`;
  void body.offsetHeight;
  body.style.transition = "height 680ms cubic-bezier(0.22, 1, 0.36, 1)";
  body.style.height = `${endHeight}px`;
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    body.removeEventListener("transitionend", onEnd);
    window.clearTimeout(timer);
    noteExpandCleanup = null;
    body.style.height = "";
    body.style.overflow = "";
    body.style.transition = "";
    body.classList.toggle("is-clamped", !expanding);
  };
  const onEnd = (e) => {
    if (e.target === body && e.propertyName === "height") finish();
  };
  const timer = window.setTimeout(finish, 760);
  body.addEventListener("transitionend", onEnd);
  noteExpandCleanup = () => {
    done = true;
    body.removeEventListener("transitionend", onEnd);
    window.clearTimeout(timer);
  };
}

function syncNoteExpand(note) {
  const body = note && note.querySelector(".note-body");
  const btn = note && note.querySelector(".note-more");
  if (!body || !btn) return;
  clearNoteExpandAnim(body);
  const expanded = note.classList.contains("is-expanded");
  const t = copy[lang];
  btn.hidden = true;
  body.classList.toggle("is-clamped", !expanded);
  if (expanded) {
    btn.hidden = false;
    btn.textContent = t.seeLess;
    btn.setAttribute("aria-expanded", "true");
    return;
  }
  // Measure overflow only while clamped so short blurbs never show the control.
  void body.offsetHeight;
  const line = Number.parseFloat(window.getComputedStyle(body).lineHeight) || 23;
  const overflows = body.scrollHeight > body.clientHeight + 1
    || body.scrollHeight > line * 4 + 2;
  btn.hidden = !overflows;
  btn.textContent = t.seeMore;
  btn.setAttribute("aria-expanded", "false");
  if (!overflows) body.classList.remove("is-clamped");
}

function paintNote() {
  const note = document.getElementById("note");
  const show = view === "project";
  if (!show) {
    note.hidden = true;
    note.textContent = "";
    note.dataset.key = "";
    note.classList.remove("show", "is-expanded");
    return;
  }
  const data = projects[index][lang];
  const key = `${index}|${lang}`;
  if (note.dataset.key === key) {
    syncNoteExpand(note);
    return;
  }
  note.dataset.key = key;
  note.classList.remove("is-expanded");
  const t = copy[lang];
  note.innerHTML = `
    <p class="note-body is-clamped">${esc(data.desc)}</p>
    <button type="button" class="note-more" data-note-more hidden aria-expanded="false">${esc(t.seeMore)}</button>
    <ul class="note-facts">${data.facts.map((fact) => `<li>${esc(fact)}</li>`).join("")}</ul>
  `;
  note.hidden = false;
  const reveal = () => syncNoteExpand(note);
  if (!motionOk) {
    reveal();
    return;
  }
  note.classList.remove("show");
  if (document.body.classList.contains("is-flipping")) return;
  void note.offsetWidth;
  note.classList.add("show");
  // Measure after the project chrome reveal so clamp width is final.
  window.requestAnimationFrame(reveal);
}

function stackHtml() {
  return `<div class="stack">${stack.map(([name, src]) => {
    const key = String(src).split("/").pop().replace(/\.\w+$/, "");
    return `<figure class="stack-item stack-item--${esc(key)}"><span class="stack-icon" aria-hidden="true"><img src="${src}" alt="" width="24" height="24" draggable="false" data-drop="figure" /></span><figcaption>${esc(name)}</figcaption></figure>`;
  }).join("")}</div>`;
}

function projectsHtml() {
  return `<ul class="project-list">${projects.map((project) => {
    const locale = project[lang] || {};
    const identity = locale.sub || locale.note || "";
    const tint = project.tint || "#ececec";
    const icon = project.icon || project.image;
    const pSlug = interactionSlug(project.name);
    return `<li><a class="app-row" href="${esc(project.href)}" target="_blank" rel="noopener noreferrer" data-track-cat="projects_dropdown" data-track-slug="projects-dropdown:${esc(pSlug)}" data-track-label="${esc(project.name)}"><span class="app-row__icon" style="background:${esc(tint)}"><img src="${esc(icon)}" alt="" width="44" height="44" draggable="false" loading="lazy" decoding="async" /></span><span class="app-row__copy"><span class="app-row__name">${esc(project.name)}</span>${identity ? `<span class="app-row__id">${esc(identity)}</span>` : ""}</span></a></li>`;
  }).join("")}</ul>`;
}

function certsHtml(t) {
  return `<ul class="cert-list">${t.certItems.map((item) => {
    const name = typeof item === "string" ? item : item.name;
    const href = typeof item === "string" ? "" : item.href;
    const label = `<img src="assets/verified.webp" alt="" width="28" height="28" /><span>${esc(name)}</span>`;
    return href
      ? `<li><a class="cert-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}</a></li>`
      : `<li>${label}</li>`;
  }).join("")}</ul>`;
}

function branchHtml(id, label, body) {
  return `<details class="branch" data-branch="${esc(id)}"><summary><span>${esc(label)}</span><span class="branch-chevron" aria-hidden="true"></span></summary><div class="branch-body"><div class="branch-panel">${body}</div></div></details>`;
}

function animateBranch(details, open) {
  const body = details.querySelector(".branch-body");
  if (!body) {
    details.open = open;
    return;
  }
  if (!motionOk) {
    details.open = open;
    details.classList.toggle("is-expanded", open);
    body.style.height = "";
    body.style.opacity = "";
    body.style.overflow = "";
    body.style.transition = "";
    return;
  }
  if (details.dataset.animating === "1") return;
  details.dataset.animating = "1";
  const duration = 360;
  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
  const finish = (propertyName, done) => {
    const onEnd = (event) => {
      if (event.target !== body || event.propertyName !== propertyName) return;
      body.removeEventListener("transitionend", onEnd);
      done();
    };
    body.addEventListener("transitionend", onEnd);
  };

  if (open) {
    details.classList.add("is-expanded");
    details.open = true;
    body.style.overflow = "hidden";
    body.style.height = "0px";
    body.style.opacity = "0";
    body.style.transition = "none";
    const target = body.scrollHeight;
    void body.offsetHeight;
    body.style.transition = `height ${duration}ms ${ease}, opacity ${Math.round(duration * 0.8)}ms ${ease}`;
    body.style.height = `${target}px`;
    body.style.opacity = "1";
    finish("height", () => {
      if (details.open) {
        body.style.height = "auto";
        body.style.overflow = "";
        body.style.transition = "";
      }
      details.dataset.animating = "0";
    });
    return;
  }

  details.classList.remove("is-expanded");
  body.style.overflow = "hidden";
  body.style.height = `${body.scrollHeight}px`;
  body.style.opacity = "1";
  body.style.transition = "none";
  void body.offsetHeight;
  body.style.transition = `height ${duration}ms ${ease}, opacity ${Math.round(duration * 0.65)}ms ease`;
  body.style.height = "0px";
  body.style.opacity = "0";
  finish("height", () => {
    details.open = false;
    body.style.height = "";
    body.style.opacity = "";
    body.style.overflow = "";
    body.style.transition = "";
    details.dataset.animating = "0";
  });
}

function bindBranches(root) {
  root.querySelectorAll(".branch").forEach((details) => {
    const summary = details.querySelector("summary");
    if (!summary || summary.dataset.bound === "1") return;
    summary.dataset.bound = "1";
    summary.addEventListener("click", (event) => {
      event.preventDefault();
      if (details.dataset.animating === "1") return;
      animateBranch(details, !details.open);
    });
  });
}

let profileMetaTimer = 0;
let profileViewsCount = null;
let profileViewsPromise = null;
let profileViewsOpen = false;
let profileViewLocationCounts = null;
let profileViewLocationsLoading = false;
let profileViewLocationsPromise = null;
let profileUpdatedMs = null;
let profileUpdatedPromise = null;

function formatProfileAgo(fromMs) {
  const t = copy[lang];
  const units = t.ago;
  const elapsed = Math.max(0, Date.now() - fromMs);
  const second = 1000;
  const minute = 60 * second;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  let value;
  let key;
  if (elapsed < minute) {
    value = Math.max(1, Math.floor(elapsed / second));
    key = "second";
  } else if (elapsed < hour) {
    value = Math.floor(elapsed / minute);
    key = "minute";
  } else if (elapsed < day) {
    value = Math.floor(elapsed / hour);
    key = "hour";
  } else if (elapsed < week) {
    value = Math.floor(elapsed / day);
    key = "day";
  } else if (elapsed < month) {
    value = Math.floor(elapsed / week);
    key = "week";
  } else {
    value = Math.max(1, Math.floor(elapsed / month));
    key = "month";
  }
  const label = units[key][value === 1 ? 0 : 1];
  if (lang === "es") return `${t.lastUpdated}: hace ${value} ${label}`;
  return `${t.lastUpdated}: ${value} ${label}`;
}

const numberTweens = new WeakMap();

function tweenNumber(el, target, format, ms, startFrom) {
  if (!el) return;
  const state = numberTweens.get(el) || { current: null, target: null, raf: 0, lang: null };
  if (target == null || !Number.isFinite(target)) {
    if (state.raf) cancelAnimationFrame(state.raf);
    state.raf = 0;
    state.current = null;
    state.target = null;
    state.lang = lang;
    numberTweens.set(el, state);
    el.textContent = format(target);
    return;
  }
  const goal = Math.round(target);
  if (state.target === goal && state.lang === lang) return;
  if (state.raf) cancelAnimationFrame(state.raf);
  const from = state.current != null
    ? state.current
    : (startFrom != null ? startFrom : goal);
  state.target = goal;
  state.lang = lang;
  if (!motionOk || from === goal) {
    state.current = goal;
    state.raf = 0;
    numberTweens.set(el, state);
    el.textContent = format(goal);
    return;
  }
  const duration = ms || 480;
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = Math.round(from + (goal - from) * eased);
    state.current = val;
    el.textContent = format(val);
    if (p < 1) {
      state.raf = requestAnimationFrame(step);
    } else {
      state.current = goal;
      state.raf = 0;
    }
  };
  state.raf = requestAnimationFrame(step);
  numberTweens.set(el, state);
}

function formatProfileViews(count) {
  const label = copy[lang].profileViews;
  if (count == null || Number.isNaN(count)) return `${label}: -`;
  return `${label}: ${Number(count).toLocaleString(lang === "es" ? "es" : "en")}`;
}

function paintProfileMeta() {
  const updated = document.getElementById("profile-updated");
  const views = document.getElementById("profile-views");
  if (!updated && !views) return;
  if (updated) {
    updated.href = profileRepo.url;
    updated.textContent = Number.isFinite(profileUpdatedMs)
      ? formatProfileAgo(profileUpdatedMs)
      : `${copy[lang].lastUpdated}: -`;
  }
  if (views) {
    tweenNumber(views, profileViewsCount, formatProfileViews, 520, 0);
    views.setAttribute("aria-expanded", String(profileViewsOpen));
  }
  const chart = document.getElementById("profile-views-chart");
  if (chart) {
    chart.classList.toggle("is-open", profileViewsOpen);
    chart.setAttribute("aria-hidden", String(!profileViewsOpen));
    if (profileViewsOpen) renderProfileViewsChart();
  }
}

let profileViewsPollTimer = 0;

function stopProfileViewsPolling() {
  window.clearInterval(profileViewsPollTimer);
  profileViewsPollTimer = 0;
}

async function refreshProfileViewsLive() {
  if (document.hidden || !inAbout(view)) return;
  await loadProfileViewLocations();
}

function startProfileViewsPolling() {
  stopProfileViewsPolling();
  if (!inAbout(view)) return;
  profileViewsPollTimer = window.setInterval(refreshProfileViewsLive, 5000);
}

function stopProfileMetaTicker() {
  window.clearInterval(profileMetaTimer);
  profileMetaTimer = 0;
  stopProfileViewsPolling();
}

function startProfileMetaTicker() {
  stopProfileMetaTicker();
  paintProfileMeta();
  profileMetaTimer = window.setInterval(paintProfileMeta, 1000);
  refreshProfileViewsLive();
  startProfileViewsPolling();
}

function readCachedProfileUpdated() {
  try {
    const raw = localStorage.getItem("delexo-profile-updated");
    if (!raw) return null;
    const data = JSON.parse(raw);
    const ms = Number(data && data.ms);
    const at = Number(data && data.at);
    if (!Number.isFinite(ms) || !Number.isFinite(at)) return null;
    if (Date.now() - at > 15 * 60 * 1000) return null;
    return ms;
  } catch (err) {
    return null;
  }
}

function writeCachedProfileUpdated(ms) {
  try {
    localStorage.setItem("delexo-profile-updated", JSON.stringify({ ms, at: Date.now() }));
  } catch (err) { /* ignore */ }
}

async function fetchProfileUpdatedMs() {
  const res = await fetch(profileRepo.commitsApi, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`commits ${res.status}`);
  const data = await res.json();
  const iso = data && data[0] && data[0].commit && data[0].commit.committer && data[0].commit.committer.date;
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) throw new Error("commits bad payload");
  return ms;
}

function trackProfileUpdated() {
  if (profileUpdatedPromise) return profileUpdatedPromise;
  const cached = readCachedProfileUpdated();
  if (cached != null) {
    profileUpdatedMs = cached;
    paintProfileMeta();
  }
  profileUpdatedPromise = (async () => {
    try {
      const ms = await fetchProfileUpdatedMs();
      profileUpdatedMs = ms;
      writeCachedProfileUpdated(ms);
    } catch (err) {
      if (profileUpdatedMs == null && cached != null) profileUpdatedMs = cached;
    }
    paintProfileMeta();
    return profileUpdatedMs;
  })();
  return profileUpdatedPromise;
}

function readCachedProfileViews() {
  try {
    const raw = localStorage.getItem("delexo-profile-views");
    if (raw == null) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch (err) {
    return null;
  }
}

function writeCachedProfileViews(count) {
  try {
    localStorage.setItem("delexo-profile-views", String(count));
  } catch (err) { /* ignore */ }
}

function readCachedLocationCounts() {
  try {
    const raw = localStorage.getItem("delexo-profile-views-cities");
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : null;
  } catch (err) {
    return null;
  }
}

function writeCachedLocationCounts(counts) {
  try {
    localStorage.setItem("delexo-profile-views-cities", JSON.stringify(counts));
  } catch (err) { /* ignore */ }
}

function slugifyLocation(label) {
  return String(label || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseGeoLocation(data) {
  if (!data || data.success === false || data.error) return null;
  const city = String(data.city || "").trim();
  const region = String(data.region_code || "").trim().toUpperCase();
  const country = String(data.country_code || "").trim().toUpperCase();
  const state = /^[A-Z]{2}$/.test(region) ? region : (/^[A-Z]{2}$/.test(country) ? country : "");
  if (!city || !state) return null;
  const label = `${city}, ${state}`;
  const slug = slugifyLocation(label);
  return slug ? { slug, label } : null;
}

async function fetchGeoJson(url, timeoutMs) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : 0;
  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: controller ? controller.signal : undefined,
    });
    if (timer) window.clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    if (timer) window.clearTimeout(timer);
    return null;
  }
}

async function detectVisitorLocation() {
  const primary = parseGeoLocation(await fetchGeoJson("https://ipwho.is/", 3500));
  if (primary) return primary;
  return parseGeoLocation(await fetchGeoJson("https://ipapi.co/json/", 3500));
}

const INITIAL_ENTRY_REFERRER = (() => {
  const ref = (document.referrer || "").trim();
  try {
    if (ref) {
      sessionStorage.setItem("delexo-entry-ref", ref);
      return ref;
    }
    return (sessionStorage.getItem("delexo-entry-ref") || "").trim();
  } catch (err) {
    return ref;
  }
})();

function classifyAndroidApp(pkg) {
  const p = String(pkg || "").toLowerCase();
  if (!p) return null;
  if (p.includes("discord")) return "Discord";
  if (p.includes("github")) return "GitHub";
  if (p.includes("twitter") || p.includes("x.android")) return "X / Twitter";
  if (p.includes("instagram")) return "Instagram";
  if (p.includes("tiktok") || p.includes("musically")) return "TikTok";
  if (p.includes("youtube")) return "YouTube";
  if (p.includes("telegram")) return "Telegram";
  if (p.includes("whatsapp")) return "WhatsApp";
  if (p.includes("reddit")) return "Reddit";
  if (p.includes("linkedin")) return "LinkedIn";
  if (p.includes("facebook") || p.includes("orca")) return "Facebook";
  if (p.includes("barcelona")) return "Threads";
  if (p.includes("snapchat")) return "Snapchat";
  if (p.includes("slack")) return "Slack";
  if (p.includes("googlequicksearchbox")) return "Google Search";
  if (p.includes("google.android.gm")) return "Gmail";
  if (p.includes("outlook")) return "Outlook";
  return `Android App (${p})`;
}

function classifySourceHost(host) {
  const h = String(host || "").toLowerCase().replace(/^www\./, "");
  if (!h || h === "delexo.store" || h === "delexoo.github.io") return null;
  if (h.includes("discord")) return "Discord";
  if (h === "github.com" || h.endsWith(".github.com") || h === "github.dev" || h.endsWith(".githubusercontent.com") || h.endsWith(".github.io")) return "GitHub";
  if (h === "t.co" || h === "x.com" || h.endsWith(".x.com") || h.includes("twitter.com")) return "X / Twitter";
  if (h.includes("instagram.com")) return "Instagram";
  if (h.includes("tiktok.com")) return "TikTok";
  if (h.includes("youtube.com") || h === "youtu.be") return "YouTube";
  if (h === "t.me" || h.includes("telegram.")) return "Telegram";
  if (h === "wa.me" || h === "l.wl.co" || h.includes("whatsapp.com")) return "WhatsApp";
  if (h.includes("reddit.com") || h === "redd.it") return "Reddit";
  if (h.includes("linkedin.com") || h === "lnkd.in") return "LinkedIn";
  if (h.includes("facebook.com") || h === "fb.com" || h.includes("messenger.com")) return "Facebook";
  if (h.includes("threads.net") || h.includes("threads.com")) return "Threads";
  if (h.includes("bsky.app") || h.includes("bsky.social")) return "Bluesky";
  if (h.includes("twitch.tv")) return "Twitch";
  if (h.includes("spotify.com")) return "Spotify";
  if (h.includes("pinterest.") || h === "pin.it") return "Pinterest";
  if (h.includes("beacons.ai")) return "Beacons";
  if (h.includes("linktr.ee")) return "Linktree";
  if (h.includes("carrd.co") || h === "guns.lol" || h === "bio.link" || h === "bento.me") return `Bio link (${h})`;
  if (h.includes("namemc.com")) return "NameMC";
  if (h.includes("gdbrowser.com")) return "GDBrowser";
  if (h.includes("chatgpt.com") || h === "chat.openai.com") return "ChatGPT";
  if (h.includes("perplexity.ai")) return "Perplexity";
  if (h.startsWith("google.") || h.includes(".google.")) return "Google Search";
  if (h === "bing.com" || h.endsWith(".bing.com")) return "Bing Search";
  if (h === "duckduckgo.com" || h.endsWith(".duckduckgo.com")) return "DuckDuckGo Search";
  if (h.includes("yahoo.com")) return "Yahoo Search";
  if (h === "search.brave.com") return "Brave Search";
  if (h.includes("ecosia.org")) return "Ecosia Search";
  if (h.includes("yandex.")) return "Yandex Search";
  return `Other (${h})`;
}

function detectVisitSource() {
  const ref = (document.referrer || INITIAL_ENTRY_REFERRER || "").trim();
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = (params.get("utm_source") || params.get("ref") || params.get("source") || "").trim();
    if (utm) {
      const mapped = classifySourceHost(utm) || utm;
      return { source: mapped.slice(0, 64), referrer: ref ? ref.slice(0, 300) : `param:${utm}`.slice(0, 300) };
    }
  } catch (err) { /* ignore */ }
  if (ref) {
    if (ref.toLowerCase().startsWith("android-app://")) {
      const pkg = ref.slice("android-app://".length).split("/")[0];
      const mapped = classifyAndroidApp(pkg);
      if (mapped) return { source: mapped.slice(0, 64), referrer: ref.slice(0, 300) };
    }
    try {
      const host = new URL(ref).hostname;
      const mapped = classifySourceHost(host);
      if (mapped) return { source: mapped.slice(0, 64), referrer: ref.slice(0, 300) };
    } catch (err) { /* ignore */ }
  }
  const ua = navigator.userAgent || "";
  if (/Discord/i.test(ua)) return { source: "Discord", referrer: null };
  if (/Instagram/i.test(ua)) return { source: "Instagram", referrer: null };
  if (/TikTok|Bytedance/i.test(ua)) return { source: "TikTok", referrer: null };
  if (/Telegram/i.test(ua)) return { source: "Telegram", referrer: null };
  if (/WhatsApp/i.test(ua)) return { source: "WhatsApp", referrer: null };
  if (/FBAN|FBAV|FBIOS|Messenger/i.test(ua)) return { source: "Facebook", referrer: null };
  if (/LinkedInApp/i.test(ua)) return { source: "LinkedIn", referrer: null };
  if (/Snapchat/i.test(ua)) return { source: "Snapchat", referrer: null };
  if (/Reddit/i.test(ua)) return { source: "Reddit", referrer: null };
  if (/Twitter/i.test(ua)) return { source: "X / Twitter", referrer: null };
  if (/MicroMessenger/i.test(ua)) return { source: "WeChat", referrer: null };
  if (/Line\//i.test(ua)) return { source: "LINE", referrer: null };
  return { source: "Direct / App (no referrer)", referrer: null };
}

function detectVisitContext() {
  const ua = navigator.userAgent || "";
  const isTablet = /iPad|Tablet/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const isMobile = !isTablet && /Mobi|Android|iPhone|iPod/i.test(ua);
  const form = isTablet ? "Tablet" : isMobile ? "Mobile" : "Desktop";
  const os = /iPhone|iPad|iPod/i.test(ua) ? "iOS"
    : /Android/i.test(ua) ? "Android"
    : /Windows/i.test(ua) ? "Windows"
    : /Macintosh|Mac OS X/i.test(ua) ? "macOS"
    : /CrOS/i.test(ua) ? "ChromeOS"
    : /Linux/i.test(ua) ? "Linux"
    : "Other OS";
  const browser = /Edg\//i.test(ua) ? "Edge"
    : /OPR\//i.test(ua) ? "Opera"
    : /Firefox|FxiOS/i.test(ua) ? "Firefox"
    : /Chrome|CriOS/i.test(ua) ? "Chrome"
    : /Safari/i.test(ua) ? "Safari"
    : "Other";
  const device = `${form} · ${os} · ${browser}`;
  const screenSize = (window.screen && window.screen.width && window.screen.height)
    ? `${window.screen.width}x${window.screen.height}`
    : null;
  let tz = null;
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch (err) { /* ignore */ }
  const language = (navigator.language || "").trim() || null;
  return { device, screen: screenSize, timezone: tz, language };
}

async function trackProfileViewLocation(shouldHit) {
  if (!shouldHit) return;
  try {
    const loc = await detectVisitorLocation();
    if (!loc) return;
    const visit = detectVisitSource();
    const ctx = detectVisitContext();
    const res = await fetch(`${profileLocationsApi.url}/rest/v1/rpc/increment_profile_view_location`, {
      method: "POST",
      cache: "no-store",
      headers: {
        apikey: profileLocationsApi.key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_slug: loc.slug,
        p_label: loc.label,
        p_source: visit.source,
        p_referrer: visit.referrer,
        p_device: ctx.device,
        p_screen: ctx.screen,
        p_timezone: ctx.timezone,
        p_language: ctx.language,
      }),
    });
    if (!res.ok) return;
    const val = Number(await res.json());
    const counts = Object.assign({}, readCachedLocationCounts() || {}, profileViewLocationCounts || {});
    const prev = (counts[loc.slug] && Number(counts[loc.slug].count)) || 0;
    counts[loc.slug] = { label: loc.label, count: Number.isFinite(val) ? val : prev + 1 };
    try { sessionStorage.setItem("delexo-profile-city-sb-hit", "1"); } catch (err) { /* ignore */ }
    profileViewLocationCounts = counts;
    writeCachedLocationCounts(counts);
    if (profileViewsOpen) renderProfileViewsChart();
  } catch (err) { /* ignore */ }
}

async function loadProfileViewLocations() {
  if (profileViewLocationsPromise) return profileViewLocationsPromise;
  const cached = readCachedLocationCounts();
  if (cached && !profileViewLocationCounts) {
    profileViewLocationCounts = cached;
  }
  const hasRows = profileViewLocationCounts && Object.keys(profileViewLocationCounts).length > 0;
  if (!hasRows) {
    profileViewLocationsLoading = true;
    if (profileViewsOpen) renderProfileViewsChart();
  }
  profileViewLocationsPromise = (async () => {
    try {
      const res = await fetch(
        `${profileLocationsApi.url}/rest/v1/profile_view_locations?select=slug,label,views&order=views.desc`,
        {
          cache: "no-store",
          headers: { apikey: profileLocationsApi.key },
        }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          const next = {};
          let total = 0;
          rows.forEach((row) => {
            const slug = row && String(row.slug || "").trim();
            const label = row && String(row.label || "").trim();
            const val = Number(row && row.views);
            if (slug && label && Number.isFinite(val) && val > 0) {
              next[slug] = { label, count: val };
              total += val;
            }
          });
          profileViewLocationCounts = next;
          writeCachedLocationCounts(next);
          profileViewsCount = total;
          writeCachedProfileViews(total);
        }
      }
    } catch (err) { /* ignore */ }
    profileViewLocationsLoading = false;
    profileViewLocationsPromise = null;
    paintProfileMeta();
    return profileViewLocationCounts || {};
  })();
  return profileViewLocationsPromise;
}

function renderProfileViewsChart() {
  const chart = document.getElementById("profile-views-chart");
  if (!chart) return;
  const t = copy[lang];
  const counts = profileViewLocationCounts || readCachedLocationCounts() || {};
  const rows = Object.keys(counts)
    .map((slug) => {
      const entry = counts[slug];
      return {
        slug,
        label: entry && entry.label ? String(entry.label) : slug,
        count: Number(entry && entry.count) || 0,
      };
    })
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count);

  if (!rows.length) {
    const msg = profileViewLocationsLoading ? t.viewsLoading : t.viewsEmpty;
    chart.innerHTML = `<div class="views-chart__inner"><div class="views-chart__head"><span class="views-chart__title">${esc(t.viewsByLocation)}</span></div><p class="views-chart__empty">${esc(msg)}</p></div>`;
    return;
  }

  const max = Math.max(...rows.map((r) => r.count), 1);
  const total = rows.reduce((sum, r) => sum + r.count, 0) || 1;
  const locale = lang === "es" ? "es" : "en";
  const fmtCount = (n) => Number(n).toLocaleString(locale);
  const fmtPct = (n) => `${Math.round(n)}%`;

  let bars = chart.querySelector(".views-chart__bars");
  if (!bars) {
    chart.innerHTML = `
      <div class="views-chart__inner">
        <div class="views-chart__head">
          <span class="views-chart__title">${esc(t.viewsByLocation)}</span>
        </div>
        <div class="views-chart__bars" role="list" aria-label="${esc(t.viewsByLocation)}"></div>
      </div>
    `;
    bars = chart.querySelector(".views-chart__bars");
  } else {
    const titleEl = chart.querySelector(".views-chart__title");
    if (titleEl) titleEl.textContent = t.viewsByLocation;
    bars.setAttribute("aria-label", t.viewsByLocation);
  }

  const existing = new Map();
  bars.querySelectorAll(".views-chart__row[data-slug]").forEach((el) => {
    existing.set(el.dataset.slug, el);
  });
  const keep = new Set(rows.map((r) => r.slug));
  existing.forEach((el, slug) => {
    if (!keep.has(slug)) el.remove();
  });

  rows.forEach((row, idx) => {
    const widthPct = Math.max(4, Math.round((row.count / max) * 100));
    const sharePct = Math.round((row.count / total) * 100);
    let el = existing.get(row.slug);
    const isNew = !el;
    if (isNew) {
      el = document.createElement("div");
      el.className = "views-chart__row is-new";
      el.dataset.slug = row.slug;
      el.setAttribute("role", "listitem");
      el.innerHTML = `
        <span class="views-chart__label"></span>
        <div class="views-chart__track" aria-hidden="true">
          <div class="views-chart__fill" style="width:0%"></div>
        </div>
        <span class="views-chart__value"><span class="views-chart__num">0</span> <span class="views-chart__pct">0%</span></span>
      `;
    }
    const labelEl = el.querySelector(".views-chart__label");
    const fillEl = el.querySelector(".views-chart__fill");
    const numEl = el.querySelector(".views-chart__num");
    const pctEl = el.querySelector(".views-chart__pct");
    if (labelEl && labelEl.textContent !== row.label) labelEl.textContent = row.label;

    const currentAtIdx = bars.children[idx];
    if (currentAtIdx !== el) {
      bars.insertBefore(el, currentAtIdx || null);
    }

    if (isNew && motionOk) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (fillEl) fillEl.style.width = `${widthPct}%`;
          tweenNumber(numEl, row.count, fmtCount, 520, 0);
          tweenNumber(pctEl, sharePct, fmtPct, 520, 0);
        });
      });
    } else {
      if (fillEl) fillEl.style.width = `${widthPct}%`;
      tweenNumber(numEl, row.count, fmtCount, 520, 0);
      tweenNumber(pctEl, sharePct, fmtPct, 520, 0);
    }
  });
}

function toggleProfileViewsChart() {
  profileViewsOpen = !profileViewsOpen;
  paintProfileMeta();
  if (profileViewsOpen) {
    refreshProfileViewsLive();
  }
}

function trackProfileViews() {
  if (profileViewsPromise) return profileViewsPromise;
  const cached = readCachedProfileViews();
  if (cached != null) profileViewsCount = cached;
  profileViewsPromise = (async () => {
    await loadProfileViewLocations();
    // Register this visitor once per page load; the database dedupes unique
    // visitors server-side, then re-read so the live count updates immediately.
    await trackProfileViewLocation(true);
    await loadProfileViewLocations();
    return profileViewsCount;
  })();
  return profileViewsPromise;
}

function paintLower() {
  const lower = document.getElementById("lower");
  const more = document.getElementById("more");
  const key = `${view}|${lang}`;
  if (key === lowerKey) {
    if (inAbout(view)) {
      clearClusterBlockInline(lower);
      clearClusterBlockInline(more);
      // Rebuild if a swap/close wiped the copy while the view key stayed put.
      if (!lower.textContent.trim() || more.hidden) lowerKey = "";
      else {
        more.hidden = false;
        paintProfileMeta();
        return;
      }
    } else return;
  }
  lowerKey = key;
  const t = copy[lang];
  if (!inAbout(view)) {
    stopProfileMetaTicker();
    if (clusterClosing || clusterSwitching) return;
    lower.classList.remove("fresh", "is-out", "is-swap-in");
    clearClusterBlockInline(lower);
    lower.innerHTML = "";
    more.classList.remove("is-out", "is-swap-in");
    clearClusterBlockInline(more);
    more.hidden = true;
    more.innerHTML = "";
    return;
  }
  lower.classList.remove("fresh", "is-out");
  more.classList.remove("is-out");
  // Collapse leftovers from Profile ↔ Links / close can leave height:0 opacity:0.
  clearClusterBlockInline(lower);
  clearClusterBlockInline(more);
    lower.innerHTML = `<div class="prose"><p>${t.profileA}</p><p>${t.profileB}</p></div>`;
    more.hidden = false;
    more.innerHTML = `
    <div class="branches">
      ${branchHtml("certs", t.certs, certsHtml(t))}
      ${branchHtml("stack", t.stack, stackHtml())}
      ${branchHtml("projects", t.projects, projectsHtml())}
      </div>
    <footer class="profile-meta">
      <a class="profile-meta__line profile-meta__link" id="profile-updated" href="${esc(profileRepo.url)}" target="_blank" rel="noopener noreferrer"></a>
      <button class="profile-meta__line profile-meta__btn" id="profile-views" type="button" aria-expanded="false" aria-controls="profile-views-chart"></button>
      <div class="views-chart" id="profile-views-chart" aria-hidden="true"></div>
    </footer>
    `;
  bindBranches(more);
  trackProfileUpdated();
  trackProfileViews();
  startProfileMetaTicker();
    if (!booted || !motionOk) return;
  // Cluster swaps already move the column; use a soft rise instead of the heavy infoUp.
  if (clusterSwitching) {
    lower.classList.remove("fresh");
    more.classList.add("is-swap-in");
    return;
  }
  void lower.offsetWidth;
  lower.classList.add("fresh");
  if (window.innerWidth <= 980) {
    window.requestAnimationFrame(() => replayMobileAboutMotion());
  }
}

function placeMore() {
  const more = document.getElementById("more");
  if (!more || more.hidden) return;
  if (window.innerWidth > 980 || inAbout(view)) {
    more.style.width = "";
    more.style.marginLeft = "";
    return;
  }
  const parent = more.parentElement;
  const stage = document.querySelector(".stage");
  const anchor = parent.getBoundingClientRect().width || !stage ? parent : stage;
  const pad = parseFloat(getComputedStyle(anchor).paddingLeft) || 0;
  const left = anchor.getBoundingClientRect().left + pad + window.scrollX;
  more.style.width = `${document.documentElement.clientWidth}px`;
  more.style.marginLeft = `${-left}px`;
}


function paintDots() {
  const el = document.getElementById("dots");
  const cards = view === "home" || view === "socials";
  el.setAttribute("aria-hidden", cards ? "false" : "true");
  const fresh = el.querySelectorAll(".dot").length !== projects.length;
  if (fresh) {
    el.innerHTML = projects.map((project, i) =>
      `<button type="button" class="dot" data-dot="${i}" aria-label="${esc(project.name)}"><span class="pip" aria-hidden="true"><span class="pip-fill"></span></span></button>`
    ).join("");
  }
  [...el.querySelectorAll(".dot")].forEach((dot, i) => {
    const on = i === index;
    if (!(fresh && on)) dot.classList.toggle("is-on", on);
    dot.tabIndex = cards ? 0 : -1;
    if (on) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
  if (fresh) {
    window.requestAnimationFrame(() => {
      const dot = el.querySelector(`[data-dot="${index}"]`);
      if (dot) dot.classList.add("is-on");
    });
  }
}

let discordOpen = false;
const DISCORD_USER_ID = "812938158806794281";

function paintDiscord() {
  const request = document.getElementById("discord-request");
  const accept = document.getElementById("discord-accept");
  const ignore = document.getElementById("discord-ignore");
  const close = document.getElementById("discord-close");
  const backdrop = document.querySelector("[data-discord-close].discord-modal__backdrop");
  request.innerHTML = text("discordRequest");
  accept.textContent = text("discordAccept");
  ignore.textContent = text("discordIgnore");
  close.setAttribute("aria-label", text("close"));
  if (backdrop) backdrop.setAttribute("aria-label", text("close"));
}

function setDiscordOpen(next) {
  const modal = document.getElementById("discord-modal");
  discordOpen = next;
  if (next) stopProgress();
  else scheduleAuto();
  if (next) {
    modal.hidden = false;
    void modal.offsetWidth;
    modal.classList.add("is-open");
    document.documentElement.classList.add("discord-open");
    document.getElementById("discord-close").focus();
    return;
  }
  modal.classList.remove("is-open");
  document.documentElement.classList.remove("discord-open");
  window.setTimeout(() => {
    if (!discordOpen) modal.hidden = true;
  }, 220);
}

function openDiscordProfile() {
  setDiscordOpen(false);
  const appLink = document.createElement("a");
  appLink.href = `discord://-/users/${DISCORD_USER_ID}`;
  appLink.rel = "noopener noreferrer";
  document.body.appendChild(appLink);
  appLink.click();
  appLink.remove();
  window.setTimeout(() => {
    window.open(`https://discord.com/users/${DISCORD_USER_ID}`, "_blank", "noopener,noreferrer");
  }, 700);
}

