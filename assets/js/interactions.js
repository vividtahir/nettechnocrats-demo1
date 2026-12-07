/* Unified Interactive Modules: Synchronized with GSAP Scroll Controllers (Zero Dual-Driver Conflicts) */
(function () {
  window.NettechUI = window.NettechUI || {};

  function initServicesSlider() {
    const viewport = document.getElementById("services-viewport");
    const track = document.getElementById("services-track");
    const dotsWrap = document.getElementById("services-dots");
    const prevBtn = document.getElementById("srv-prev");
    const nextBtn = document.getElementById("srv-next");
    if (!viewport || !track) return;

    const slides = Array.from(track.querySelectorAll(".service-slide"));
    if (!slides.length) return;

    let currentIdx = 0;
    let currentX = 0;
    let isDragging = false;
    let startX = 0;
    let dragStartTranslate = 0;
    let movedPx = 0;
    let externalScrollToIndex = null;
    let externalScrollDelta = null;

    function getStepWidth() {
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
      return slides[0].getBoundingClientRect().width + gap;
    }

    function getMaxShift() {
      return Math.max(0, track.scrollWidth - viewport.clientWidth + 24);
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(
          (_, i) =>
            `<button type="button" class="services-dot ${i === 0 ? "is-active" : ""}" aria-label="Go to service slide ${i + 1}" data-dot="${i}"></button>`
        )
        .join("");
      dotsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-dot]");
        if (!btn) return;
        goTo(Number(btn.dataset.dot));
      });
    }

    function updateDots(idx) {
      currentIdx = Math.max(0, Math.min(slides.length - 1, idx));
      if (!dotsWrap) return;
      dotsWrap.querySelectorAll(".services-dot").forEach((d, i) => {
        d.classList.toggle("is-active", i === currentIdx);
      });
    }

    function applyX(x, immediate) {
      const maxShift = getMaxShift();
      const clamped = Math.max(-maxShift, Math.min(0, x));
      currentX = clamped;
      if (window.gsap && !immediate) {
        window.gsap.to(track, { x: clamped, duration: 0.55, ease: "power3.out", overwrite: "auto" });
      } else {
        track.style.transform = `translate3d(${clamped}px, 0, 0)`;
      }
      const step = getStepWidth();
      updateDots(Math.round(Math.abs(clamped) / step));
    }

    function goTo(idx) {
      const clampedIdx = Math.max(0, Math.min(slides.length - 1, idx));
      if (externalScrollToIndex) {
        externalScrollToIndex(clampedIdx);
        updateDots(clampedIdx);
        return;
      }
      const targetX = -(clampedIdx * getStepWidth());
      applyX(targetX, false);
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goTo(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(currentIdx + 1));

    viewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(currentIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(currentIdx - 1);
      }
    });

    viewport.addEventListener("dragstart", (e) => e.preventDefault());

    viewport.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      movedPx = 0;
      startX = e.clientX;
      dragStartTranslate = currentX;
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      movedPx += Math.abs(dx);
      if (externalScrollDelta) {
        externalScrollDelta(-dx);
        startX = e.clientX;
      } else {
        applyX(dragStartTranslate + dx, true);
      }
    });

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      if (!externalScrollDelta) {
        const step = getStepWidth();
        goTo(Math.round(Math.abs(currentX) / step));
      }
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    slides.forEach((s) => {
      s.addEventListener("click", (e) => {
        if (movedPx > 12) e.preventDefault();
      });
    });

    window.addEventListener("resize", () => {
      if (!externalScrollToIndex) applyX(currentX, true);
    }, { passive: true });

    window.NettechUI.services = {
      getSlideCount: () => slides.length,
      getMaxShift,
      setActiveDot: updateDots,
      setScrollBridge: (toIndexFn, deltaFn) => {
        externalScrollToIndex = toIndexFn;
        externalScrollDelta = deltaFn;
      },
      clearScrollBridge: () => {
        externalScrollToIndex = null;
        externalScrollDelta = null;
      }
    };
  }

  function initAudienceStage() {
    const nodes = document.querySelectorAll(".audience-node");
    const medallions = document.querySelectorAll(".audience-medallion");
    if (!nodes.length || !medallions.length) return;

    function activate(idx) {
      nodes.forEach((n, i) => n.classList.toggle("is-active", i === idx));
      medallions.forEach((m, i) => m.classList.toggle("is-highlighted", i === idx));
    }

    window.NettechUI.setAudienceHighlight = activate;

    nodes.forEach((node) => {
      const idx = Number(node.dataset.audience);
      node.addEventListener("mouseenter", () => activate(idx));
      node.addEventListener("focus", () => activate(idx));
      node.addEventListener("mouseleave", () => activate(-1));
    });

    medallions.forEach((med) => {
      const idx = Number(med.dataset.medallion);
      med.addEventListener("mouseenter", () => activate(idx));
      med.addEventListener("mouseleave", () => activate(-1));
    });
  }

  function initCaseStudyDeck() {
    const deck = document.getElementById("case-deck");
    const cases = window.NETTECH_DATA?.caseStudies;
    if (!deck || !cases?.length) return;

    const cards = Array.from(deck.querySelectorAll(".case-card"));
    const titleEl = document.getElementById("case-title");
    const catEl = document.getElementById("case-category");
    const descEl = document.getElementById("case-desc");
    const metricEl = document.getElementById("case-metric");
    const metricLblEl = document.getElementById("case-metric-label");
    const linkEl = document.getElementById("case-link");
    const tagsEl = document.getElementById("case-tags");
    const counterEl = document.getElementById("case-counter");
    const prevBtn = document.getElementById("case-prev");
    const nextBtn = document.getElementById("case-next");
    const ICONS = window.NETTECH_ICONS || {};

    let activeIndex = -1;
    let externalScrollToCase = null;

    function renderActiveCase(idx, skipDeckCss) {
      const clamped = ((idx % cases.length) + cases.length) % cases.length;
      if (clamped === activeIndex && skipDeckCss) return;
      activeIndex = clamped;
      const item = cases[activeIndex];

      if (!skipDeckCss) {
        cards.forEach((card, cardIdx) => {
          const rel = (cardIdx - activeIndex + cases.length) % cases.length;
          card.setAttribute("data-pos", String(rel));
          card.setAttribute("aria-hidden", rel === 0 ? "false" : "true");
        });
      } else {
        cards.forEach((card, cardIdx) => {
          card.setAttribute("aria-hidden", cardIdx === activeIndex ? "false" : "true");
        });
      }

      if (catEl) catEl.textContent = item.category;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (metricEl) metricEl.textContent = item.metric;
      if (metricLblEl) metricLblEl.textContent = item.metricLabel;
      if (linkEl) linkEl.href = item.href;
      if (counterEl) counterEl.textContent = `0${activeIndex + 1} / 0${cases.length}`;

      if (tagsEl) {
        tagsEl.innerHTML = item.tags
          .map(
            (t) => `
              <div class="case-tag-pill">
                <span class="icon-badge icon-badge--${t.color}">${ICONS.sparkles || ""}</span>
                <span>${t.label}</span>
              </div>
            `
          )
          .join("");

        if (window.gsap && skipDeckCss) {
          window.gsap.from(tagsEl.children, {
            x: 18,
            opacity: 0,
            duration: 0.35,
            stagger: 0.05,
            ease: "power2.out",
            overwrite: "auto"
          });
        }
      }
    }

    window.setActiveCaseStudy = renderActiveCase;
    renderActiveCase(0, false);

    function requestCase(targetIdx) {
      const clamped = ((targetIdx % cases.length) + cases.length) % cases.length;
      if (externalScrollToCase) {
        externalScrollToCase(clamped);
      } else {
        renderActiveCase(clamped, false);
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => requestCase(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => requestCase(activeIndex + 1));

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.caseIdx);
        if (idx === activeIndex) {
          window.location.href = cases[idx].href;
        } else {
          requestCase(idx);
        }
      });
    });

    let touchStartX = 0;
    deck.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    deck.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        requestCase(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }, { passive: true });

    window.NettechUI.cases = {
      setScrollBridge: (fn) => { externalScrollToCase = fn; },
      clearScrollBridge: () => { externalScrollToCase = null; }
    };
  }

  function initProcessSteps() {
    const list = document.getElementById("process-list");
    if (!list) return;
    const steps = Array.from(list.querySelectorAll(".process-step"));
    let activeIdx = 1;
    let externalScrollToStep = null;

    function activateStep(idx) {
      const clamped = Math.max(0, Math.min(steps.length - 1, idx));
      if (clamped === activeIdx) return;
      activeIdx = clamped;
      steps.forEach((s, i) => s.classList.toggle("is-active", i === activeIdx));
    }

    window.setActiveProcessStep = activateStep;

    steps.forEach((step, idx) => {
      step.addEventListener("click", () => {
        if (externalScrollToStep) externalScrollToStep(idx);
        else activateStep(idx);
      });
      step.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (externalScrollToStep) externalScrollToStep(idx);
          else activateStep(idx);
        }
      });
    });

    window.NettechUI.process = {
      setScrollBridge: (fn) => { externalScrollToStep = fn; },
      clearScrollBridge: () => { externalScrollToStep = null; }
    };
  }

  function initBeyondPanel() {
    const listEl = document.getElementById("beyond-list");
    const pillars = window.NETTECH_DATA?.beyondPillars;
    const ICONS = window.NETTECH_ICONS || {};
    if (!listEl || !pillars?.length) return;

    const iconEl = document.getElementById("beyond-icon");
    const titleEl = document.getElementById("beyond-title");
    const sumEl = document.getElementById("beyond-summary");
    const detEl = document.getElementById("beyond-detail");
    let currentIdx = -1;

    function renderList(activeIdx) {
      listEl.innerHTML = pillars
        .map(
          (p, i) => `
            <button type="button" class="beyond-row ${i === activeIdx ? "is-active" : ""}" role="tab" aria-selected="${i === activeIdx}" data-beyond="${i}">
              <span class="beyond-row__num">${p.num}</span>
              <span class="beyond-row__name">${p.title}</span>
              <span aria-hidden="true">${i === activeIdx ? "&minus;" : "+"}</span>
            </button>
          `
        )
        .join("");
    }

    function setPillar(idx) {
      const clamped = Math.max(0, Math.min(pillars.length - 1, idx));
      if (clamped === currentIdx) return;
      currentIdx = clamped;
      const p = pillars[currentIdx];
      if (iconEl && ICONS[p.icon]) iconEl.innerHTML = ICONS[p.icon];
      if (titleEl) titleEl.textContent = p.title;
      if (sumEl) sumEl.textContent = p.summary;
      if (detEl) detEl.textContent = p.detail;
      renderList(currentIdx);
    }

    window.setActiveBeyondPillar = setPillar;
    setPillar(0);

    listEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-beyond]");
      if (!btn) return;
      setPillar(Number(btn.dataset.beyond));
    });
  }

  function initFaqAccordions() {
    document.querySelectorAll(".faq-list").forEach((list) => {
      const items = Array.from(list.querySelectorAll(".faq-item"));
      items.forEach((item) => {
        const trigger = item.querySelector(".faq-trigger");
        const icon = item.querySelector(".faq-icon");
        if (!trigger) return;

        trigger.addEventListener("click", () => {
          const isOpen = item.classList.contains("is-open");
          items.forEach((other) => {
            other.classList.remove("is-open");
            const t = other.querySelector(".faq-trigger");
            const ic = other.querySelector(".faq-icon");
            if (t) t.setAttribute("aria-expanded", "false");
            if (ic) ic.textContent = "+";
          });

          if (!isOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
            if (icon) icon.textContent = "\u2212";
          }
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initServicesSlider();
    initAudienceStage();
    initCaseStudyDeck();
    initProcessSteps();
    initBeyondPanel();
    initFaqAccordions();
  });
})();
