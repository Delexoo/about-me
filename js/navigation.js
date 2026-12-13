// Delexo navigation: paint(), view changes, language and project stepping.
function isClusterToggleNav(next, from) {
  return (
    inAbout(next) ||
    next === "socials" ||
    (next === "home" && (inAbout(from) || from === "socials"))
  );
}

function lockMobileNav() {
  mobileNavBusy = true;
  document.body.classList.add("is-mobile-nav-busy");
  window.clearTimeout(mobileNavBusyTimer);
  // Hard ceiling so a missed unlock can never brick Profile/Links forever.
  mobileNavBusyTimer = window.setTimeout(() => {
    if (mobileNavBusy) unlockMobileNav();
  }, 2800);
}

function unlockMobileNav() {
  mobileNavBusy = false;
  document.body.classList.remove("is-mobile-nav-busy");
  window.clearTimeout(mobileNavBusyTimer);
  mobileNavBusyTimer = 0;
}

function releaseMobileNav(exitToken) {
  if (exitToken === aboutExitToken) unlockMobileNav();
}

function abortMobileNav() {
  aboutExitToken += 1;
  window.clearTimeout(mobileSocialsRevealTimer);
  mobileSocialsRevealTimer = 0;
  cancelMobileDeckReveal();
  document.body.classList.remove("is-about-exit", "is-socials-await");
  unlockMobileNav();
}

function paint() {
  document.body.dataset.view = view;
  document.getElementById("stage").dataset.view = view;
  document.documentElement.lang = lang;
  paintLang();
  paintIdentity();
  paintActions();
  paintNote();
  paintLower();
  paintPanel(0, true);
  paintDots();
  paintHistory();
  paintDiscord();
  paintShare();
  if (!clusterHold) placeCluster();
}


function goTo(next) {
  if (next === "profile") next = inAbout(view) ? "home" : "skills";
  if (next === "socials" && view === "socials") next = "home";
  if (!next || next === view) return;
  const mobileEarly = motionOk && window.innerWidth <= 980;
  // Never drop a Profile/Links/home click — preempt any in-flight mobile transition.
  if (mobileEarly && mobileNavBusy) abortMobileNav();
  if (clusterClosing || clusterSwitching) abortClusterClose();
  if (mobileEarly) cancelMobileDeckReveal();
  window.clearTimeout(mobileSocialsRevealTimer);
  mobileSocialsRevealTimer = 0;
  document.body.classList.remove("is-booting", "is-deck-boot", "is-socials-await", "is-home-reveal");
  if (next === "project") {
    wrapBusy = false;
    wrapQueue = 0;
    sliding = false;
  } else {
    document.body.classList.remove("is-project-sliding");
    clearProjectChrome();
  }
  const prev = view;
  const panel = document.getElementById("panel");
  const cardUp = (name) => name === "home" || name === "socials";
  const closing = motionOk && prev === "project" && cardUp(next);
  const shouldFlip = motionOk && ((cardUp(prev) && next === "project") || (prev === "project" && cardUp(next)));
  const active = panel.querySelector(".card.is-on");
  const first = shouldFlip && active ? active.getBoundingClientRect() : null;
  // Peek positions of every non-active card, captured before the view switches,
  // so the neighbours can glide off-screen on the same clock as the morph.
  const deckEl = active ? active.parentElement : null;
  const neighborEls = shouldFlip && deckEl ? [...deckEl.children].filter((c) => c !== active) : [];
  const firsts = shouldFlip && neighborEls.length ? neighborEls.map((n) => n.getBoundingClientRect()) : null;
  const mobile = motionOk && window.innerWidth <= 980;
  const slideOut = mobile && prev === "home" && inAbout(next);
  const slideIn = mobile && inAbout(prev) && next === "home";
  const deckExit =
    mobile && mobileShowsDeck(prev) && !mobileShowsDeck(next) && !slideOut && next !== "project";
  const deckEnter =
    mobile && !mobileShowsDeck(prev) && mobileShowsDeck(next) && !slideIn;
  const exitToken = ++aboutExitToken;
  if (document.body.classList.contains("is-about-exit")) {
    panel.getAnimations().forEach((anim) => anim.cancel());
    document.body.classList.remove("is-about-exit");
  }
  // Leaving the profile on a phone: the portrait slides off first, and only
  // then does the project deck come back, so the two never overlap.
  if (slideIn) {
    lockMobileNav();
    const portrait = document.querySelector(".portrait");
    view = next;
    stopProgress();
    document.body.classList.add("is-about-exit");
    if (portrait) {
      portrait.animate(
        [
          { transform: "translateX(0px)", opacity: 1 },
          { transform: "translateX(70%)", opacity: 0 },
        ],
        { duration: MOBILE_PROFILE_PORTRAIT_MS, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" }
      );
    }
    window.setTimeout(() => {
      if (exitToken !== aboutExitToken) return;
      if (portrait) {
        portrait.getAnimations().forEach((anim) => anim.cancel());
        portrait.style.transform = "";
        portrait.style.opacity = "";
      }
      document.body.classList.add("is-deck-await");
      paint();
      revealMobileInfo();
      document.body.classList.remove("is-about-exit");
      mobileDeckRevealEnter(true).then(() => {
        if (exitToken !== aboutExitToken || view !== "home") return;
        scheduleAuto();
      }).finally(() => releaseMobileNav(exitToken));
    }, motionOk ? MOBILE_PROFILE_PORTRAIT_MS : 0);
    return;
  }
  if (slideOut) {
    lockMobileNav();
    const target = next;
    stopProgress();
    document.body.classList.add("is-about-exit");
    mobileDeckRevealExit().then(() => {
      if (exitToken !== aboutExitToken) return;
      view = target;
      paint();
      revealMobileInfo();
      document.body.classList.remove("is-about-exit");
    }).finally(() => releaseMobileNav(exitToken));
    return;
  }
  const mobileCloseSocials = mobile && prev === "socials" && next === "home";
  if (mobileCloseSocials) {
    lockMobileNav();
    stopProgress();
    const row = document.getElementById("social-row");
    if (row && !row.hidden && motionOk) {
      row.classList.remove("is-in");
      void row.offsetWidth;
      row.classList.add("is-out");
    }
    window.setTimeout(() => {
      if (exitToken !== aboutExitToken) return;
      if (row) {
        row.classList.remove("is-out");
        row.hidden = true;
      }
      view = "home";
      document.body.classList.add("is-deck-await");
      paint();
      revealMobileInfo();
      mobileDeckRevealEnter(true).then(() => {
        if (exitToken !== aboutExitToken || view !== "home") return;
        scheduleAuto();
      }).finally(() => releaseMobileNav(exitToken));
    }, motionOk ? MOBILE_SOCIALS_ROW_OUT_MS : 0);
    return;
  }
  const mobileOpenSocials = mobile && prev === "home" && next === "socials";
  if (mobileOpenSocials) {
    lockMobileNav();
    stopProgress();
    mobileDeckRevealExit({ holdPanelOffscreen: true }).then(() => {
      if (exitToken !== aboutExitToken) return;
      view = "socials";
      holdMobilePanelOffscreen();
      document.body.classList.add("is-socials-await");
      paint();
      revealMobileInfo();
      mobileSocialsRevealTimer = window.setTimeout(() => {
        if (exitToken !== aboutExitToken || view !== "socials") return;
        revealMobileSocialRow();
        releaseMobileNav(exitToken);
      }, MOBILE_SOCIALS_LINKS_DELAY_MS);
    }).catch(() => releaseMobileNav(exitToken));
    return;
  }
  // Profile ↔ Links: never run deck enter/exit — that was sliding Mochi under the icons.
  const mobileAboutToSocials = mobile && inAbout(prev) && next === "socials";
  if (mobileAboutToSocials) {
    lockMobileNav();
    stopProgress();
    const portrait = document.querySelector(".portrait");
    document.body.classList.add("is-about-exit");
    const hadAbout = dismissAboutContent(MOBILE_PROFILE_OUT_MS);
    const wait = motionOk
      ? Math.max(hadAbout ? MOBILE_PROFILE_OUT_MS : 0, portrait ? MOBILE_PROFILE_PORTRAIT_MS : 0)
      : 0;
    if (portrait && motionOk) {
      portrait.style.transition = "none";
      portrait.animate(
        [
          { opacity: 1, transform: "translateY(0px) scale(1)" },
          { opacity: 0, transform: "translateY(-6px) scale(0.97)" },
        ],
        { duration: MOBILE_PROFILE_OUT_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }
    window.setTimeout(() => {
      if (exitToken !== aboutExitToken) return;
      document.body.classList.remove("is-about-exit");
      view = "socials";
      holdMobilePanelOffscreen();
      document.body.classList.add("is-socials-await");
      paint();
      if (portrait) {
        portrait.getAnimations().forEach((anim) => anim.cancel());
        portrait.style.transform = "";
        portrait.style.opacity = "";
        portrait.style.transition = "";
      }
      mobileSocialsRevealTimer = window.setTimeout(() => {
        if (exitToken !== aboutExitToken || view !== "socials") return;
        revealMobileSocialRow();
        releaseMobileNav(exitToken);
      }, MOBILE_PROFILE_LINKS_REVEAL_MS);
    }, wait);
    return;
  }
  const mobileSocialsToAbout = mobile && prev === "socials" && inAbout(next);
  if (mobileSocialsToAbout) {
    lockMobileNav();
    stopProgress();
    const row = document.getElementById("social-row");
    if (row && !row.hidden && motionOk) {
      row.classList.remove("is-in");
      void row.offsetWidth;
      row.classList.add("is-out");
    }
    window.setTimeout(() => {
      if (exitToken !== aboutExitToken) return;
      hideSocialRow(row);
      view = next;
      holdMobilePanelOffscreen();
      paint();
      revealMobileInfo();
      releaseMobileNav(exitToken);
    }, motionOk ? MOBILE_SOCIALS_ROW_OUT_MS : 0);
    return;
  }
  if (deckExit) {
    lockMobileNav();
    const target = next;
    stopProgress();
    mobileDeckRevealExit().then(() => {
      if (exitToken !== aboutExitToken) return;
      view = target;
      paint();
      revealMobileInfo();
      if (mobileShowsDeck(view)) scheduleAuto();
    }).finally(() => releaseMobileNav(exitToken));
    return;
  }
  if (deckEnter) {
    lockMobileNav();
    stopProgress();
    view = next;
    document.body.classList.add("is-deck-await");
    paint();
    mobileDeckRevealEnter(true).then(() => {
      if (exitToken !== aboutExitToken) return;
      scheduleAuto();
    }).finally(() => releaseMobileNav(exitToken));
    return;
  }
  const closeSocials =
    motionOk && window.innerWidth > 980 && prev === "socials" && next === "home";
  const closeAbout =
    motionOk && window.innerWidth > 980 && inAbout(prev) && next === "home";
  const swapToAbout =
    motionOk && window.innerWidth > 980 && prev === "socials" && inAbout(next);
  const swapToSocials =
    motionOk && window.innerWidth > 980 && inAbout(prev) && next === "socials";
  if (closeSocials) {
    stopProgress();
    clusterClosing = true;
    closeSocialsTransition(() => {
      scheduleAuto();
    });
    return;
  }
  if (closeAbout) {
    stopProgress();
    clusterClosing = true;
    closeAboutTransition(() => {
      scheduleAuto();
    });
    return;
  }
  if (swapToAbout) {
    swapSocialsForAboutTransition(next, scheduleAuto);
    return;
  }
  if (swapToSocials) {
    swapAboutForSocialsTransition(scheduleAuto);
    return;
  }
  // Home uses flex centring; profile and links use padding-top. Without a bridge
  // the column snaps the moment the view flips or the social row mounts.
  const openCluster =
    motionOk &&
    window.innerWidth > 980 &&
    prev === "home" &&
    (inAbout(next) || next === "socials");
  if (openCluster) {
    const identity = document.querySelector(".col-left .identity");
    const anchorTop = identity ? identity.getBoundingClientRect().top : 0;
    clusterHold = true;
    view = next;
    stopProgress();
    paint();
    clusterHold = false;
    openClusterTransition(anchorTop);
    return;
  }
  const stepping = (prev === "project" && cardUp(next)) || (cardUp(prev) && next === "project");
  const col = stepping ? document.querySelector(".col-left") : null;
  if (col) col.style.transition = "none";
  cancelNeighbors(active);
  if (closing) {
    document.body.classList.add("is-closing");
    // Hold deck scroll until the shrink-back morph finishes.
    sliding = true;
    wrapBusy = true;
    wrapQueue = 0;
    clearProjectChrome();
  } else if (shouldFlip) {
    document.body.classList.add("is-flipping");
    if (next === "project" && motionOk) {
      // Keep chapters/title/note/actions fully hidden until the card morph finishes.
      // Do not run the home dots exit cascade — it fights the hold and scrambles.
      document.body.classList.remove("is-dots-exit", "is-dots-reveal", "is-dots-ready");
      holdProjectChrome();
    }
  } else {
    clearProjectChrome();
  }
  const identity = document.querySelector(".col-left .identity");
  const socialsToProject = prev === "socials" && next === "project";
  const identityTop = socialsToProject && identity && window.innerWidth > 980
    ? identity.getBoundingClientRect().top
    : null;
  if (socialsToProject) {
    // Hide Links immediately so they cannot float over project info.
    hideSocialRow();
    const leftCol = col || document.querySelector(".col-left");
    if (leftCol) {
      leftCol.style.transition = "none";
      leftCol.style.paddingTop = "";
      leftCol.style.justifyContent = "";
    }
  }
  view = next;
  // Reset scroll before the panel morph so history / mobile page position never
  // bleeds into the next view.
  if (prev === "project" || next === "project" || (window.innerWidth <= 980 && !inAbout(view) && view !== "socials")) {
    window.scrollTo(0, 0);
  }
  const deckElLive = document.getElementById("deck");
  if (shouldFlip && deckElLive) {
    deckElLive.classList.remove("is-stepping");
    deckElLive.style.transition = "none";
    deckElLive.getAnimations().forEach((anim) => anim.cancel());
  }
  paint();
  if (identityTop != null && identity && motionOk) {
    const dy = identityTop - identity.getBoundingClientRect().top;
    if (Math.abs(dy) > 0.5) {
      identity.style.transition = "none";
      identity.style.transform = `translateY(${dy}px)`;
      void identity.offsetWidth;
      window.requestAnimationFrame(() => {
        identity.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
        identity.style.transform = "translateY(0px)";
      });
      window.setTimeout(() => resetIdentityDrift(identity), 560);
    }
  }
  if (col) {
    void col.offsetWidth;
    col.style.transition = "";
  }
  if (mobileShowsDeck(view)) scheduleAuto();
  else stopProgress();
  if (!first) {
    document.body.classList.remove("is-closing", "is-flipping");
    sliding = false;
    wrapBusy = false;
    wrapQueue = 0;
    if (view === "project") revealProjectChrome();
    else clearProjectChrome();
    return;
  }
  if (closing) {
    // Freeze the home rail on the active index before the shrink — otherwise the
    // deck animates from project transform:none and looks like it is hunting.
    const deckLive = document.getElementById("deck");
    if (deckLive) {
      deckLive.style.transition = "none";
      placeDeck(0, true);
    }
    if (next === "home") {
      document.body.classList.remove("is-dots-exit", "is-dots-reveal");
      document.body.classList.add("is-dots-ready");
    }
    void panel.offsetWidth;
    // Skip neighbor fly-ins on close: they scramble against the rail settle.
    if (!runShrink(panel, first)) {
      document.body.classList.remove("is-closing");
      settleHomeDeckAfterClose();
    }
    return;
  }
  const current = panel.querySelector(".card.is-on");
  if (!current) {
    document.body.classList.remove("is-flipping");
    revealProjectChrome();
    return;
  }
  void panel.offsetWidth;
  if (!runFlip(panel, first, firsts, neighborEls)) {
    document.body.classList.remove("is-flipping");
    revealProjectChrome();
  }
}

function setLang(next) {
  if ((next !== "en" && next !== "es") || next === lang) return;
  lang = next;
  try { localStorage.setItem("delexo-lang", lang); } catch (err) { /* ignore */ }
  paint();
}


function cancelDeckMotion() {
  wrapToken += 1;
  projectSlideToken += 1;
  wrapBusy = false;
  sliding = false;
  wrapQueue = 0;
  document.body.classList.remove("is-project-sliding");
  const deck = document.getElementById("deck");
  if (!deck) return;
  deck.classList.remove("is-stepping");
  deck.querySelectorAll(".card").forEach((card) => {
    card.getAnimations().forEach((anim) => anim.cancel());
    card.style.transform = "";
    card.classList.remove("is-project-exit", "is-project-enter");
  });
}

function setIndex(next, opts) {
  if (next < 0 || next >= projects.length || next === index) return;
  const force = !!(opts && opts.force);
  // Scroll steps wait for the current move; clicks/dots may preempt it.
  if (!force && (wrapBusy || sliding)) return;
  if (force) cancelDeckMotion();
  const wrap = force ? 0
    : index === projects.length - 1 && next === 0 ? 1
    : index === 0 && next === projects.length - 1 ? -1
    : 0;
  document.body.classList.remove("is-booting", "is-deck-boot");
  stopProgress();
  const deck = document.getElementById("deck");
  const previous = view === "project" && deck ? deck.querySelector(".card.is-on") : null;
  const step = wrap || (next > index ? 1 : -1);
  sliding = true;
  // Keep the outgoing full panel visible across the paint that switches is-on.
  if (view === "project" && previous && motionOk && !force) {
    document.body.classList.add("is-project-sliding");
    previous.classList.add("is-project-exit");
  }
  index = next;
  if (view === "project") {
    paintPanel(0);
    paintDots();
    paintHistory();
    scheduleAuto();
    actionKey = "";
    paintIdentity();
    paintActions();
    paintNote();
    window.scrollTo(0, 0);
    if (force || !previous || !motionOk) {
      cancelDeckMotion();
      return;
    }
    slideProject(previous, step);
    return;
  }
  // Home/socials: animate the deck rail (including wrap via clones).
  paintPanel(force ? 0 : wrap, force);
  if (force) {
    cancelDeckMotion();
    placeDeck(0, true);
  }
  paintDots();
  scheduleAuto();
}

function stepProjects(direction) {
  // Infinite loop: last → first and first → last. Ignore input while a step animates.
  if (wrapBusy || sliding) return;
  const count = projects.length;
  setIndex((index + direction + count) % count);
}

