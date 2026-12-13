// Delexo history: screenshot previews + timeline under project full view.
const HISTORY_SHOT_W = 1280;
const HISTORY_SHOT_H = 800;
let historyEra = 0;
let historyKey = "";

function projectHistory() {
  const project = projects[index];
  return project && Array.isArray(project.history) ? project.history : [];
}

function setHistoryEra(next) {
  const eras = projectHistory();
  if (!eras.length) return;
  const clamped = Math.max(0, Math.min(eras.length - 1, next));
  if (clamped === historyEra && historyKey === `${index}|${lang}`) {
    syncHistoryControls(true);
    return;
  }
  historyEra = clamped;
  paintHistory(true, true);
}

function stepHistory(direction) {
  setHistoryEra(historyEra + direction);
}

function scrollHistoryTimelineToActive(root) {
  const timeline = root.querySelector(".project-history__timeline");
  const active = root.querySelector(`[data-history-era="${historyEra}"]`);
  if (!timeline || !active) return;
  const behavior = motionOk ? "smooth" : "auto";
  const item = active.closest(".project-history__item") || active;
  if (timeline.scrollWidth > timeline.clientWidth + 1) {
    const rel = item.offsetLeft - timeline.offsetLeft;
    const target = rel - (timeline.clientWidth - item.offsetWidth) / 2;
    const max = timeline.scrollWidth - timeline.clientWidth;
    timeline.scrollTo({
      left: Math.max(0, Math.min(max, target)),
      behavior,
    });
    return;
  }
  if (timeline.scrollHeight <= timeline.clientHeight + 1) return;
  const rel = active.offsetTop - timeline.offsetTop;
  const target = rel - (timeline.clientHeight - active.offsetHeight) / 2;
  const max = timeline.scrollHeight - timeline.clientHeight;
  timeline.scrollTo({
    top: Math.max(0, Math.min(max, target)),
    behavior,
  });
}

function historyPreviewHtml(era, locale) {
  const bar = `<div class="project-history__bar" aria-hidden="true"><i></i><i></i><i></i><span class="project-history__host">${esc(era.host || "")}</span></div>`;
  const title = esc(locale.title || "");
  const src = esc(era.image || "");
  return `<figure class="project-history__frame">${bar}<div class="project-history__stage project-history__stage--still"><img class="project-history__shot" src="${src}" alt="${title}" width="${HISTORY_SHOT_W}" height="${HISTORY_SHOT_H}" decoding="async" /></div></figure>`;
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

function paintHistory(keepEra, scrollTimeline) {
  const root = document.getElementById("project-history");
  if (!root) return;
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
  const locale = era[lang] || era.en || {};
  const t = copy[lang];
  const timeline = eras.map((item, i) => {
    const loc = item[lang] || item.en || {};
    const title = loc.title || item.date || t.history;
    const tag = item.date
      ? `<span class="project-history__tag">${esc(item.date)}</span>`
      : "";
    return `<li class="project-history__item"><button type="button" class="project-history__chapter${i === historyEra ? " is-on" : ""}" data-history-era="${i}" aria-current="${i === historyEra ? "true" : "false"}"><span class="project-history__label"><span class="project-history__name">${esc(title)}</span>${tag}</span></button></li>`;
  }).join("");
  root.innerHTML = `
    <div class="project-history__head">
      <h2 class="project-history__title">${esc(t.history)}</h2>
    </div>
    <div class="project-history__body">
      <div class="project-history__visual">
        ${historyPreviewHtml(era, locale)}
        ${locale.note ? `<p class="project-history__note">${esc(locale.note)}</p>` : ""}
      </div>
      <nav class="project-history__timeline-wrap" aria-label="${esc(t.history)}">
        <ol class="project-history__timeline">${timeline}</ol>
      </nav>
    </div>
  `;
  root.hidden = false;
  syncHistoryControls(!!scrollTimeline);
}