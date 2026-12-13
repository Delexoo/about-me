// Delexo history: readable docs on the left, wash panel + year timeline on the right.
let historyEra = 0;
let historyKey = "";

function projectHistory() {
  const project = projects[index];
  return project && Array.isArray(project.history) ? project.history : [];
}

function historyYear(item, i, eras) {
  const list = eras && eras.length ? eras : item ? [item] : [];
  const last = list[list.length - 1] || item;
  const match = String((last && last.date) || (item && item.date) || "").match(/\d{4}/);
  const latest = match ? Number(match[0]) : 2026;
  if (typeof i === "number" && list.length) {
    return String(latest - (list.length - 1 - i));
  }
  return String(latest);
}

function historyLocale(era) {
  return (era && (era[lang] || era.en)) || {};
}

function setHistoryEra(next) {
  const eras = projectHistory();
  if (!eras.length) return;
  const clamped = Math.max(0, Math.min(eras.length - 1, next));
  const sameView = historyKey === `${index}|${lang}`;
  if (clamped === historyEra && sameView) {
    syncHistoryControls(true);
    return;
  }
  historyEra = clamped;
  if (sameView) {
    applyHistoryEra();
    return;
  }
  paintHistory(true, true);
}

function stepHistory(direction) {
  setHistoryEra(historyEra + direction);
}

function scrollHistoryTimelineToActive(root) {
  const timeline = root.querySelector(".project-history__timeline");
  const active = root.querySelector(".project-history__timeline [data-history-era].is-on");
  if (!timeline || !active) return;
  const item = active.closest(".project-history__item") || active;
  const behavior = motionOk ? "smooth" : "auto";
  const rel = item.offsetLeft - timeline.offsetLeft;
  const target = rel - (timeline.clientWidth - item.offsetWidth) / 2;
  const max = timeline.scrollWidth - timeline.clientWidth;
  if (max <= 0) return;
  timeline.scrollTo({
    left: Math.max(0, Math.min(max, target)),
    behavior,
  });
}

function historyFactsHtml(locale) {
  const facts = Array.isArray(locale.facts) ? locale.facts : [];
  return `<ul class="note-facts" id="history-facts">${facts.map((fact) => `<li>${esc(fact)}</li>`).join("")}</ul>`;
}

function historyPreviewHtml(era, locale, i, eras) {
  const bar = `<div class="project-history__bar" aria-hidden="true"><i></i><i></i><i></i><span class="project-history__host">${esc(era.host || "")}</span></div>`;
  const title = esc(locale.title || historyYear(era, i, eras));
  const src = esc(era.image || "");
  return `<figure class="project-history__frame">${bar}<div class="project-history__stage"><img class="project-history__shot" src="${src}" alt="${title}" decoding="async" /></div></figure>`;
}

function syncHistoryControls(scrollTimeline) {
  const root = document.getElementById("project-history");
  if (!root || root.hidden) return;
  const chapters = root.querySelectorAll("[data-history-era]");
  chapters.forEach((chapter) => {
    const on = Number(chapter.dataset.historyEra) === historyEra;
    chapter.classList.toggle("is-on", on);
    chapter.setAttribute("aria-current", on ? "true" : "false");
  });
  if (scrollTimeline) scrollHistoryTimelineToActive(root);
}

function applyHistoryEra() {
  const root = document.getElementById("project-history");
  if (!root || root.hidden) return;
  const eras = projectHistory();
  const era = eras[historyEra];
  if (!era) return;
  const locale = historyLocale(era);
  syncHistoryControls(true);
  const img = root.querySelector(".project-history__shot");
  const host = root.querySelector(".project-history__host");
  const note = root.querySelector("#history-note");
  const body = note && note.querySelector(".note-body");
  if (img) {
    img.src = era.image || "";
    img.alt = locale.title || historyYear(era, historyEra, eras);
  }
  if (host) host.textContent = era.host || "";
  if (body) {
    note.classList.remove("is-expanded", "swap");
    body.textContent = locale.note || "";
    const facts = root.querySelector("#history-facts");
    if (facts) facts.outerHTML = historyFactsHtml(locale);
    if (typeof syncNoteExpand === "function") {
      window.requestAnimationFrame(() => syncNoteExpand(note));
    }
  }
}

function paintHistory(keepEra, scrollTimeline) {
  const root = document.getElementById("project-history");
  if (!root) return;
  const project = projects[index];
  const eras = projectHistory();
  const show = view === "project" && eras.length > 0;
  if (!show) {
    root.hidden = true;
    root.innerHTML = "";
    historyKey = "";
    historyEra = 0;
    return;
  }
  const key = `${index}|${lang}`;
  if (!keepEra || !historyKey.startsWith(`${index}|`)) {
    historyEra = 0;
  } else {
    historyEra = Math.min(historyEra, eras.length - 1);
  }
  historyKey = key;
  const era = eras[Math.min(historyEra, eras.length - 1)] || eras[0];
  const locale = historyLocale(era);
  const t = copy[lang];
  const timeline = eras.map((item, i) => {
    const year = historyYear(item, i, eras);
    return `<li class="project-history__item"><button type="button" class="project-history__mark${i === historyEra ? " is-on" : ""}" data-history-era="${i}" aria-label="${esc(year)}" aria-current="${i === historyEra ? "true" : "false"}"><span class="project-history__year">${esc(year)}</span></button></li>`;
  }).join("");
  root.style.setProperty("--wash", project.wash || "#eceae6");
  root.style.setProperty("--tint", project.tint || "#f2f2f0");
  root.innerHTML = `
    <div class="project-history__copy">
      <h2 class="project-history__name">${esc(t.history)}</h2>
      <div class="actions">
        <button type="button" class="icon-btn" data-go="home" aria-label="${esc(t.back)}">${icon("back")}${tip(t.back)}</button>
      </div>
      <div class="note" id="history-note">
        <p class="note-body is-clamped">${esc(locale.note || "")}</p>
        <button type="button" class="note-more" data-history-more hidden aria-expanded="false">${esc(t.seeMore)}</button>
        ${historyFactsHtml(locale)}
      </div>
    </div>
    <div class="project-history__aside">
      <div class="project-history__panel">
        ${historyPreviewHtml(era, locale, historyEra, eras)}
        <nav class="project-history__timeline-wrap" aria-label="${esc(t.history)}">
          <ol class="project-history__timeline">${timeline}</ol>
        </nav>
      </div>
    </div>
  `;
  root.hidden = false;
  syncHistoryControls(!!scrollTimeline);
  const note = root.querySelector("#history-note");
  if (note && typeof syncNoteExpand === "function") {
    const reveal = () => syncNoteExpand(note);
    window.requestAnimationFrame(() => window.requestAnimationFrame(reveal));
  }
}
