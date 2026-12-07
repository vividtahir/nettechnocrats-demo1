/* ============================================================================
   NETTECHNOCRATS — PREMOTIO-INSPIRED SCROLL CHOREOGRAPHY ENGINE
   Modular GSAP + ScrollTrigger + Lenis Architecture
   Strictly preserves approved resting-state UI, layouts, colors, and typography
   ============================================================================ */
(function () {
  const DESKTOP_BP = "(min-width: 1024px)";
  const TABLET_BP = "(min-width: 721px) and (max-width: 1023px)";
  const MOBILE_BP = "(max-width: 720px)";

  function initMotionSystem() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Prevent harsh jumps on mobile address bar resize / Safari viewport changes
    ScrollTrigger.config({ ignoreMobileResize: true });

    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    let lenis = null;
    let tickerFn = null;
    const cleanups = [];

    // -------------------------------------------------------------------------
    // 1. UNIFIED SMOOTH SCROLL CONTROLLER (Lenis + ScrollTrigger)
    // -------------------------------------------------------------------------
    if (window.Lenis && !isTouch) {
      lenis = new window.Lenis({
        duration: 1.12,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.0
      });

      lenis.on("scroll", ScrollTrigger.update);
      tickerFn = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);

      // Smooth anchor links synchronized through Lenis
      const onAnchorClick = (e) => {
        const a = e.target.closest('a[href^="#"]');
        if (!a) return;
        const hash = a.getAttribute("href");
        if (!hash || hash === "#") return;
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -72, duration: 1.0 });
        }
      };
      document.addEventListener("click", onAnchorClick);
      cleanups.push(() => document.removeEventListener("click", onAnchorClick));
    }

    function scrollToTargetY(y, duration = 0.85) {
      if (lenis) {
        lenis.scrollTo(y, { duration });
      } else {
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }

    // -------------------------------------------------------------------------
    // MASTER CONTEXT + RESPONSIVE MATCHMEDIA
    // -------------------------------------------------------------------------
    const ctx = gsap.context(() => {
      // =======================================================================
      // SECTION 01: CINEMATIC HERO (Entrance + Multi-Layer Scrubbed Parallax)
      // =======================================================================
      const heroSec = document.querySelector(".hero");
      const heroTitles = gsap.utils.toArray(".hero__title-inner");
      const heroTitleLines = gsap.utils.toArray(".hero__title-line");
      const heroCharFloat = document.querySelector(".hero__char-float");
      const heroChar = document.querySelector(".hero__character");
      const heroCopy = document.querySelector(".hero__copy");
      const heroDesc = document.querySelector(".hero__desc");
      const heroCta = document.querySelector(".hero__cta-row");
      const heroStats = gsap.utils.toArray(".hero__stats > div");

      if (heroSec && heroTitles.length) {
        // Initial cinematic entrance (leaves exact resting-state design)
        const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });
        introTl
          .from(heroTitles, { yPercent: 105, opacity: 0, duration: 0.82, stagger: 0.09, clearProps: "transform" })
          .from([heroDesc, heroCta].filter(Boolean), { y: 20, opacity: 0, duration: 0.62, stagger: 0.08, clearProps: "transform" }, "-=0.45")
          .from(heroChar, { x: 65, y: 40, scale: 0.94, opacity: 0, duration: 0.95, ease: "power3.out", clearProps: "transform" }, "-=0.72")
          .from(heroStats, { y: 16, opacity: 0, duration: 0.52, stagger: 0.07, clearProps: "transform" }, "-=0.52");

        // Gentle idle float ONLY on inner wrapper so it never fights scroll or mouse transforms
        if (heroCharFloat) {
          gsap.to(heroCharFloat, {
            y: -12,
            rotation: -1.1,
            duration: 3.1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }

        // Scroll-driven hero depth sequence (immediateRender: false preserves intro entrance cleanly)
        const heroScrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroSec,
            start: "top top",
            end: "bottom top",
            scrub: 0.6
          }
        });

        heroScrollTl
          .to(heroCopy, { y: -64, opacity: 0.25, ease: "none", immediateRender: false }, 0)
          .to(heroTitleLines[0] || {}, { x: -24, ease: "none", immediateRender: false }, 0)
          .to(heroTitleLines[2] || {}, { x: 24, ease: "none", immediateRender: false }, 0)
          .to(heroChar, { x: 46, y: -92, scale: 1.09, rotation: 7, ease: "none", immediateRender: false }, 0)
          .to(".hero__clouds-back", { x: -78, y: 28, scale: 1.06, ease: "none", immediateRender: false }, 0)
          .to(".hero__clouds-front", { x: 64, y: -24, scale: 1.08, ease: "none", immediateRender: false }, 0)
          .to(heroStats, { y: -26, opacity: 0.3, stagger: 0.04, ease: "none", immediateRender: false }, 0);

        // Mouse-responsive 3D perspective on .hero__visual container (isolated layer)
        if (!isTouch && document.querySelector(".hero__visual")) {
          const visual = document.querySelector(".hero__visual");
          const rx = gsap.quickTo(visual, "rotationY", { duration: 0.65, ease: "power2.out" });
          const ry = gsap.quickTo(visual, "rotationX", { duration: 0.65, ease: "power2.out" });
          const tx = gsap.quickTo(visual, "x", { duration: 0.65, ease: "power2.out" });
          const onMove = (e) => {
            const rect = heroSec.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            rx(nx * 9);
            ry(-ny * 7);
            tx(nx * 18);
          };
          const onLeave = () => { rx(0); ry(0); tx(0); };
          heroSec.addEventListener("pointermove", onMove);
          heroSec.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            heroSec.removeEventListener("pointermove", onMove);
            heroSec.removeEventListener("pointerleave", onLeave);
          });
        }
      }

      // Synchronized animated statistics counters
      document.querySelectorAll("[data-counter]").forEach((el) => {
        const target = Number(el.dataset.counter);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 98%",
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 1.45,
              ease: "power2.out",
              onUpdate: () => {
                const num = Math.round(obj.val);
                el.textContent = (target >= 1000 ? num.toLocaleString("en-US") : num) + suffix;
              }
            });
          }
        });
      });

      // =======================================================================
      // SECTION 02: CONNECTED DIGITAL GROWTH (Kinetic Typography + Scrubbed Ecosystem)
      // =======================================================================
      const revealEl = document.querySelector("[data-word-reveal]");
      if (revealEl) {
        const words = revealEl.textContent.trim().split(/\s+/);
        revealEl.innerHTML = words.map((w) => `<span class="reveal-word">${w}</span>`).join(" ");
        const wordSpans = revealEl.querySelectorAll(".reveal-word");

        gsap.fromTo(
          wordSpans,
          { color: "#B9B4A6", y: 6 },
          {
            color: "#142330",
            y: 0,
            stagger: 0.07,
            ease: "none",
            scrollTrigger: {
              trigger: revealEl,
              start: "top 86%",
              end: "bottom 42%",
              scrub: 0.45
            }
          }
        );

        const ecoTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".connect-bridge",
            start: "top 88%",
            end: "bottom 30%",
            endTrigger: ".ecosystem-row",
            scrub: 0.55
          }
        });

        ecoTl
          .fromTo(".connect-bridge__stem", { scaleY: 0 }, { scaleY: 1, duration: 0.25, ease: "none" }, 0)
          .fromTo(".connect-bridge__label", { opacity: 0.2, y: 10 }, { opacity: 1, y: 0, duration: 0.2, ease: "none" }, 0.1)
          .fromTo(
            ".ecosystem-row",
            { clipPath: "inset(0 50% 0 50%)" },
            { clipPath: "inset(0 0% 0 0%)", duration: 0.35, ease: "none", clearProps: "clipPath" },
            0.15
          )
          .fromTo(
            ".ecosystem-item",
            { y: 38, opacity: 0.2 },
            { y: 0, opacity: 1, stagger: 0.08, duration: 0.55, ease: "none" },
            0.25
          )
          .fromTo(
            ".ecosystem-item .icon-badge",
            { scale: 0.72, rotation: -12 },
            { scale: 1, rotation: 0, stagger: 0.08, duration: 0.45, ease: "none" },
            0.3
          );
      }

      // =======================================================================
      // SECTION 03: INTERACTIVE SERVICES (Horizontal Scroll Pin + Premotio 3D Arc)
      // =======================================================================
      const servicesSec = document.querySelector(".services-sec");
      const servicesViewport = document.getElementById("services-viewport");
      const servicesTrack = document.getElementById("services-track");
      const serviceSlides = gsap.utils.toArray(".service-slide");

      if (servicesSec && servicesTrack && serviceSlides.length) {
        gsap.fromTo(
          ".services-sec__title",
          { clipPath: "inset(0 0 100% 0)", y: 24 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            ease: "none",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: ".services-sec__header",
              start: "top 96%",
              end: "top 72%",
              scrub: 0.35
            }
          }
        );

        const mmServices = gsap.matchMedia();

        // Desktop: Vertical scroll drives horizontal carousel + curved 3D card perspective
        mmServices.add(DESKTOP_BP, () => {
          servicesTrack.classList.add("is-scrubbed");
          const slideImgs = serviceSlides.map((s) => s.querySelector(".service-slide__img"));
          const slideBadges = serviceSlides.map((s) => s.querySelector(".service-slide__badge"));

          const getShift = () => Math.max(240, servicesTrack.scrollWidth - servicesViewport.clientWidth + 48);

          function updateCurve(progress) {
            const maxShift = getShift();
            const trackX = -progress * maxShift;
            gsap.set(servicesTrack, { x: trackX });

            const vw = servicesViewport.clientWidth;
            const centerScreen = vw * 0.5;
            const totalSlides = serviceSlides.length;

            // Synchronize progress indicator dot seamlessly
            if (window.NettechUI?.services?.setActiveDot) {
              const activeDot = Math.min(totalSlides - 1, Math.round(progress * (totalSlides - 1)));
              window.NettechUI.services.setActiveDot(activeDot);
            }

            // Apply curved Premotio 3D perspective & parallax per card
            serviceSlides.forEach((slide, idx) => {
              const cardCenterLocal = slide.offsetLeft + slide.offsetWidth * 0.5 + trackX;
              const norm = Math.max(-1.4, Math.min(1.4, (cardCenterLocal - centerScreen) / (vw * 0.5)));
              const rotY = -norm * 10;
              const yArc = Math.abs(norm) * 18;
              const scl = 1 - Math.min(0.065, Math.abs(norm) * 0.045);

              gsap.set(slide, {
                rotateY: rotY,
                y: yArc,
                scale: scl
              });

              if (slideImgs[idx]) {
                gsap.set(slideImgs[idx], {
                  scale: 1.07,
                  xPercent: -norm * 4.5
                });
              }
              if (slideBadges[idx]) {
                gsap.set(slideBadges[idx], { rotation: norm * 8 });
              }
            });
          }

          const srvST = ScrollTrigger.create({
            trigger: servicesSec,
            start: "top top",
            end: () => "+=" + Math.max(950, getShift() + 340),
            pin: true,
            scrub: 0.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateCurve(self.progress)
          });

          // Synchronize buttons, dots & drag onto the single pinned ScrollTrigger source of truth
          if (window.NettechUI?.services?.setScrollBridge) {
            window.NettechUI.services.setScrollBridge(
              (targetIdx) => {
                const denom = Math.max(1, serviceSlides.length - 1);
                const targetP = targetIdx / denom;
                const targetScroll = srvST.start + targetP * (srvST.end - srvST.start);
                scrollToTargetY(targetScroll, 0.75);
              },
              (scrollDelta) => {
                const nextY = Math.max(0, window.scrollY + scrollDelta * 1.35);
                if (lenis) {
                  lenis.scrollTo(nextY, { immediate: true, force: true });
                }
                window.scrollTo(0, nextY);
                ScrollTrigger.update();
              }
            );
          }

          updateCurve(0);

          return () => {
            servicesTrack.classList.remove("is-scrubbed");
            gsap.set([servicesTrack, ...serviceSlides, ...slideImgs.filter(Boolean), ...slideBadges.filter(Boolean)], {
              clearProps: "transform"
            });
            window.NettechUI?.services?.clearScrollBridge?.();
          };
        });

        // Mobile & Tablet: Native horizontal drag/swipe preserved + lightweight vertical scroll stagger
        mmServices.add("(max-width: 1023px)", () => {
          gsap.fromTo(
            serviceSlides,
            { y: 28, opacity: 0.4 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.06,
              ease: "none",
              scrollTrigger: {
                trigger: servicesViewport,
                start: "top 92%",
                end: "top 48%",
                scrub: 0.4
              }
            }
          );
        });
      }

      // =======================================================================
      // SECTION 04: WHO WE WORK WITH (Coordinated Scroll-Driven Spatial Composition)
      // =======================================================================
      const audStage = document.querySelector(".audience-stage");
      if (audStage) {
        const audNodes = gsap.utils.toArray(".audience-node");
        const audMeds = gsap.utils.toArray(".audience-medallion");

        gsap.fromTo(
          ".audience-sec__title",
          { clipPath: "inset(0 0 100% 0)", y: 20 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            ease: "none",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: ".audience-sec__header",
              start: "top 96%",
              end: "top 74%",
              scrub: 0.35
            }
          }
        );

        const audTl = gsap.timeline({
          scrollTrigger: {
            trigger: audStage,
            start: "top 88%",
            end: "center 46%",
            scrub: 0.6
          }
        });

        audTl
          .fromTo(".audience-pill", { scaleX: 0.72, scaleY: 0.85 }, { scaleX: 1, scaleY: 1, duration: 0.55, ease: "none" }, 0)
          .fromTo(
            audMeds,
            {
              y: (i) => (i % 2 === 0 ? 32 : -24),
              rotation: (i) => [-14, -5, 5, 14][i] || 0,
              scale: 0.72
            },
            {
              y: 0,
              rotation: 0,
              scale: 1,
              stagger: 0.08,
              duration: 0.65,
              ease: "none"
            },
            0.08
          )
          .fromTo(
            audNodes,
            {
              x: (i) => [-32, 32, -32, 32][i] || 0,
              y: (i) => [-20, -20, 20, 20][i] || 0,
              opacity: 0.3
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              stagger: 0.08,
              duration: 0.6,
              ease: "none"
            },
            0.12
          );

        // Secondary gentle depth drift while scrolling past center
        gsap.to(".audience-center", {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: audStage,
            start: "center 65%",
            end: "bottom top",
            scrub: 0.8
          }
        });
      }

      // =======================================================================
      // SECTION 05: PORTFOLIO / CASE STUDIES (Premotio 3D Pinned Stacked Deck)
      // =======================================================================
      const casesPin = document.getElementById("cases-pin-section");
      const caseDeck = document.getElementById("case-deck");
      const caseCards = gsap.utils.toArray(".case-card");

      if (casesPin && caseDeck && caseCards.length && window.setActiveCaseStudy) {
        const mmCases = gsap.matchMedia();

        // Desktop: Full 3D physical stacked card deck scrubbed continuously with scroll
        mmCases.add(DESKTOP_BP, () => {
          caseDeck.classList.add("is-scrubbed");
          const total = caseCards.length;
          const backColors = ["#FFFFFF", "#FFC9DF", "#F8DC58", "#C7EEFF", "#DDF7D3"];
          let lastSyncedIdx = -1;

          function render3DDeck(progress) {
            const fIdx = progress * (total - 1);
            const activeIdx = Math.min(total - 1, Math.max(0, Math.round(fIdx)));

            if (activeIdx !== lastSyncedIdx) {
              lastSyncedIdx = activeIdx;
              window.setActiveCaseStudy(activeIdx, true);
            }

            caseCards.forEach((card, i) => {
              const rel = i - fIdx; // 0 = front active card, < 0 = peeled off, > 0 = stacked behind

              if (rel < -0.01) {
                // Physical 3D shuffle-behind: solid while swinging out (0..0.5), then tucks behind incoming solid card (0.5..1) with zero ghosting
                const peel = Math.min(1, -rel);
                if (peel <= 0.5) {
                  const t = peel / 0.5;
                  const easeOut = 1 - Math.pow(1 - t, 2);
                  gsap.set(card, {
                    zIndex: 60 + i,
                    x: -easeOut * 115,
                    y: -easeOut * 38,
                    z: easeOut * 45,
                    rotateX: easeOut * 6,
                    rotateY: -easeOut * 18,
                    rotateZ: -easeOut * 9,
                    scale: 1 - easeOut * 0.06,
                    opacity: 1,
                    backgroundColor: "#FFFFFF"
                  });
                } else {
                  const t = (peel - 0.5) / 0.5;
                  const easeIn = t * t * (3 - 2 * t);
                  gsap.set(card, {
                    zIndex: Math.max(1, 10 - i),
                    x: -115 * (1 - easeIn),
                    y: -38 + easeIn * 54,
                    z: -easeIn * 90,
                    rotateX: 6 * (1 - easeIn),
                    rotateY: -18 * (1 - easeIn),
                    rotateZ: -9 * (1 - easeIn),
                    scale: 0.94 - easeIn * 0.14,
                    opacity: t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.28),
                    backgroundColor: "#FFFFFF"
                  });
                }
              } else {
                // Active card & upcoming cards fanned cleanly behind (100% solid, zero double-exposure)
                const depth = Math.max(0, rel);
                const zIdx = Math.round(total - depth) + 25;
                const yPeek = depth <= 2 ? -depth * 22 : (depth - 2) * 22;
                const xSplit = depth < 0.5 && depth > 0.02 ? Math.sin(depth * Math.PI * 2) * 32 : 0;
                const tiltZ = depth < 0.04 ? 0 : (i % 2 === 0 ? 1 : -1) * Math.min(4, depth * 1.4);
                const rotX = depth * -2.5;
                const scl = Math.max(0.8, 1 - depth * 0.065);
                const colorIdx = Math.min(backColors.length - 1, Math.round(depth));

                gsap.set(card, {
                  zIndex: zIdx,
                  x: xSplit,
                  y: yPeek,
                  z: -depth * 45,
                  rotateX: rotX,
                  rotateY: 0,
                  rotateZ: tiltZ,
                  scale: scl,
                  opacity: 1,
                  backgroundColor: backColors[colorIdx]
                });
              }
            });
          }

          const caseST = ScrollTrigger.create({
            trigger: casesPin,
            start: "top top",
            end: "+=2000",
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
            onUpdate: (self) => render3DDeck(self.progress)
          });

          if (window.NettechUI?.cases?.setScrollBridge) {
            window.NettechUI.cases.setScrollBridge((targetIdx) => {
              const targetP = targetIdx / Math.max(1, total - 1);
              const targetScroll = caseST.start + targetP * (caseST.end - caseST.start);
              scrollToTargetY(targetScroll, 0.72);
            });
          }

          render3DDeck(0);

          return () => {
            caseDeck.classList.remove("is-scrubbed");
            gsap.set(caseCards, { clearProps: "all" });
            window.NettechUI?.cases?.clearScrollBridge?.();
            window.setActiveCaseStudy(0, false);
          };
        });

        // Mobile & Tablet: Lightweight non-pinned deck entrance preserving swipe & buttons
        mmCases.add("(max-width: 1023px)", () => {
          window.setActiveCaseStudy(0, false);
          gsap.fromTo(
            caseDeck,
            { y: 28, scale: 0.95 },
            {
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: casesPin, start: "top 86%", end: "top 40%", scrub: 0.4 }
            }
          );
        });
      }

      // =======================================================================
      // SECTION 06: OUR PROCESS (Pinned Sequential Storytelling + Mask Reveals)
      // =======================================================================
      const processSec = document.querySelector(".process-sec");
      const processSteps = gsap.utils.toArray(".process-step");
      const processAside = document.querySelector(".process-aside");

      if (processSec && processSteps.length && window.setActiveProcessStep) {
        const procImgs = processSteps.map((s) => s.querySelector(".process-step__media img"));
        const mmProc = gsap.matchMedia();

        mmProc.add(DESKTOP_BP, () => {
          let lastProcIdx = -1;

          const procST = ScrollTrigger.create({
            trigger: processSec,
            start: "top 8%",
            end: "+=1150",
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(processSteps.length - 1, Math.floor(self.progress * processSteps.length * 0.999));
              if (idx !== lastProcIdx) {
                lastProcIdx = idx;
                window.setActiveProcessStep(idx);
                if (procImgs[idx]) {
                  gsap.fromTo(
                    procImgs[idx],
                    { clipPath: "inset(0 100% 0 0)", scale: 1.14 },
                    { clipPath: "inset(0 0% 0 0)", scale: 1.0, duration: 0.55, ease: "power3.out", overwrite: "auto", clearProps: "clipPath" }
                  );
                }
              }
              if (processAside) {
                gsap.set(processAside, { y: (0.5 - self.progress) * 32 });
              }
            }
          });

          if (window.NettechUI?.process?.setScrollBridge) {
            window.NettechUI.process.setScrollBridge((targetIdx) => {
              const stepSpan = 1 / processSteps.length;
              const targetP = Math.min(0.95, targetIdx * stepSpan + stepSpan * 0.4);
              const targetScroll = procST.start + targetP * (procST.end - procST.start);
              scrollToTargetY(targetScroll, 0.65);
            });
          }

          return () => {
            gsap.set([processAside, ...procImgs.filter(Boolean)].filter(Boolean), { clearProps: "all" });
            window.NettechUI?.process?.clearScrollBridge?.();
          };
        });

        mmProc.add("(max-width: 1023px)", () => {
          processSteps.forEach((step, idx) => {
            ScrollTrigger.create({
              trigger: step,
              start: "top 65%",
              end: "bottom 35%",
              onEnter: () => window.setActiveProcessStep(idx),
              onEnterBack: () => window.setActiveProcessStep(idx)
            });
          });
        });
      }

      // =======================================================================
      // SECTION 07: BEYOND THE CAMPAIGN (Yellow Panel 3D Float + Dual Cloud Parallax)
      // =======================================================================
      const beyondSec = document.querySelector(".beyond-sec");
      const beyondPanel = document.getElementById("beyond-panel");
      if (beyondSec) {
        gsap.fromTo(
          ".beyond-left__title",
          { clipPath: "inset(0 0 100% 0)", y: 24 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            ease: "none",
            clearProps: "clipPath",
            scrollTrigger: { trigger: beyondSec, start: "top 95%", end: "top 70%", scrub: 0.35 }
          }
        );

        gsap.fromTo(
          ".beyond-clouds-back",
          { x: 40, y: 20 },
          {
            x: -85,
            y: -14,
            ease: "none",
            scrollTrigger: { trigger: beyondSec, start: "top bottom", end: "bottom top", scrub: 1 }
          }
        );

        gsap.fromTo(
          ".beyond-clouds-front",
          { x: -35, y: 12 },
          {
            x: 65,
            y: -6,
            ease: "none",
            scrollTrigger: { trigger: beyondSec, start: "top bottom", end: "bottom top", scrub: 0.65 }
          }
        );

        if (beyondPanel) {
          gsap.fromTo(
            beyondPanel,
            { y: 54, rotateY: -6, rotateX: 4, scale: 0.96 },
            {
              y: -16,
              rotateY: 2,
              rotateX: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: beyondSec, start: "top 85%", end: "bottom 25%", scrub: 0.6 }
            }
          );

          // Gently progress through the 4 pillars as user scrolls across the section on desktop
          const mmBeyond = gsap.matchMedia();
          mmBeyond.add(DESKTOP_BP, () => {
            if (!window.setActiveBeyondPillar) return;
            ScrollTrigger.create({
              trigger: beyondSec,
              start: "top 42%",
              end: "bottom 58%",
              onUpdate: (self) => {
                const idx = Math.min(3, Math.floor(self.progress * 4));
                window.setActiveBeyondPillar(idx);
              }
            });
          });
        }
      }

      // =======================================================================
      // SECTION 08 & INTERNAL PAGES: TESTIMONIALS, CAPABILITY ROWS, METRICS & HERO CLOUDS
      // =======================================================================
      const pageHeroClouds = document.querySelector(".page-hero__clouds");
      if (pageHeroClouds) {
        gsap.to(pageHeroClouds, {
          x: 45,
          y: 12,
          ease: "none",
          scrollTrigger: { trigger: ".page-hero", start: "top top", end: "bottom top", scrub: 0.7 }
        });
        gsap.to(".page-hero__media", {
          y: -36,
          scale: 1.04,
          ease: "none",
          scrollTrigger: { trigger: ".page-hero", start: "top top", end: "bottom top", scrub: 0.7 }
        });
      }

      // Editorial cards / Testimonial perspective sweep (supports forward & reverse cleanly)
      gsap.utils.toArray(".editorial-grid").forEach((grid) => {
        const cards = grid.querySelectorAll(".editorial-card");
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { x: 26, y: 28, rotateY: -6, opacity: 0.35 },
          {
            x: 0,
            y: 0,
            rotateY: 0,
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: grid, start: "top 88%", end: "top 42%", scrub: 0.5 }
          }
        );
      });

      gsap.utils.toArray(".capability-rows").forEach((rowsWrap) => {
        const rows = rowsWrap.querySelectorAll(".capability-row");
        if (!rows.length) return;
        gsap.fromTo(
          rows,
          { x: -24, opacity: 0.35 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.07,
            ease: "none",
            scrollTrigger: { trigger: rowsWrap, start: "top 90%", end: "bottom 55%", scrub: 0.5 }
          }
        );
      });

      // =======================================================================
      // SECTION 09: FAQ (Lightweight Scroll-Linked Reveal, No Pinning)
      // =======================================================================
      const faqSec = document.querySelector(".faq-sec");
      if (faqSec) {
        gsap.fromTo(
          ".faq-aside",
          { y: 24, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: { trigger: faqSec, start: "top 88%", end: "top 48%", scrub: 0.45 }
          }
        );

        gsap.fromTo(
          ".faq-list .faq-item",
          { x: 28, opacity: 0.3 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.07,
            ease: "none",
            scrollTrigger: { trigger: ".faq-list", start: "top 90%", end: "center 52%", scrub: 0.5 }
          }
        );
      }

      // =======================================================================
      // SECTION 10: CONVERSION CTA (Multi-Layer Breakout Character + Clouds + Perspective)
      // =======================================================================
      const ctaSec = document.querySelector(".cta-sec");
      const ctaBanner = document.querySelector(".cta-banner");
      const ctaChar = document.querySelector(".cta-banner__character");
      const ctaClouds = document.querySelector(".cta-banner__clouds");
      if (ctaSec && ctaBanner) {
        const ctaTl = gsap.timeline({
          scrollTrigger: {
            trigger: ctaSec,
            start: "top 92%",
            end: "bottom 35%",
            scrub: 0.55
          }
        });

        ctaTl
          .fromTo(ctaBanner, { rotateX: 6, scale: 0.94 }, { rotateX: 0, scale: 1, duration: 0.55, ease: "none" }, 0)
          .fromTo(ctaChar, { y: 68, rotation: -6, scale: 0.9 }, { y: -14, rotation: 2, scale: 1.03, duration: 0.85, ease: "none" }, 0)
          .fromTo(ctaClouds, { x: -38 }, { x: 26, duration: 0.9, ease: "none" }, 0)
          .fromTo(
            ".cta-banner__title",
            { clipPath: "inset(0 0 100% 0)", y: 20 },
            { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.25, ease: "none", clearProps: "clipPath" },
            0.02
          );
      }

      // =======================================================================
      // SECTION 11: EDITORIAL FOOTER (Oversized Type + Orbital Stickers + Columns)
      // =======================================================================
      const footer = document.querySelector(".site-footer");
      if (footer) {
        const footerTl = gsap.timeline({
          scrollTrigger: {
            trigger: footer,
            start: "top 94%",
            end: "bottom bottom",
            scrub: 0.45
          }
        });

        footerTl
          .fromTo(
            ".footer-statement",
            { clipPath: "inset(0 0 100% 0)", y: 22 },
            { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.3, ease: "none", clearProps: "clipPath" },
            0
          )
          .fromTo(
            ".sticker-slot",
            { y: 42, scale: 0.72, rotation: (i) => (i % 2 === 0 ? -18 : 18) },
            { y: 0, scale: 1, rotation: 0, stagger: 0.05, duration: 0.65, ease: "none" },
            0.05
          )
          .fromTo(
            ".footer-grid > div",
            { y: 24, opacity: 0.35 },
            { y: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: "none" },
            0.15
          );
      }

      // =======================================================================
      // INTERACTIVE FOOTER PILLS — ANTI-GRAVITY CURSOR REPULSION PHYSICS
      // =======================================================================
      const stickerCluster = document.querySelector(".sticker-cluster");
      if (stickerCluster && !isTouch) {
        const badges = Array.from(stickerCluster.querySelectorAll(".sticker-badge"));
        if (badges.length) {
          stickerCluster.classList.add("is-physics");
          const getBaseRot = (el) => {
            if (el.classList.contains("sticker-badge--green")) return -7;
            if (el.classList.contains("sticker-badge--pink")) return -9;
            if (el.classList.contains("sticker-badge--yellow")) return 8;
            if (el.classList.contains("sticker-badge--lavender")) return -4;
            if (el.classList.contains("sticker-badge--cyan")) return 5;
            if (el.classList.contains("sticker-badge--orange")) return 4;
            return 0;
          };

          const bodies = badges.map((badge) => {
            const slot = badge.closest(".sticker-slot") || badge;
            const baseRot = getBaseRot(badge);
            return {
              badge,
              slot,
              baseRot,
              rot: baseRot,
              vRot: 0,
              x: 0,
              y: 0,
              vx: 0,
              vy: 0,
              hx: 0,
              hy: 0,
              r: 44
            };
          });

          let mouseX = -9999;
          let mouseY = -9999;
          let pointerInside = false;
          let simActive = false;

          const RADIUS = 180;
          const ACCEL = 5.4;
          const SPRING_K = 0.045;
          const DAMPING = 0.87;
          const MAX_TRAVEL = 140;

          const syncAnchors = () => {
            for (let i = 0; i < bodies.length; i++) {
              const rect = bodies[i].slot.getBoundingClientRect();
              bodies[i].hx = rect.left + rect.width * 0.5;
              bodies[i].hy = rect.top + rect.height * 0.5;
              bodies[i].r = Math.max(rect.width, rect.height) * 0.52;
            }
          };

          const onMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            const cRect = stickerCluster.getBoundingClientRect();
            const pad = RADIUS + 40;
            pointerInside =
              mouseX >= cRect.left - pad &&
              mouseX <= cRect.right + pad &&
              mouseY >= cRect.top - pad &&
              mouseY <= cRect.bottom + pad;
            if (pointerInside) simActive = true;
          };

          const onLeave = () => {
            pointerInside = false;
            mouseX = -9999;
            mouseY = -9999;
          };

          const tickPhysics = (_time, deltaMs) => {
            if (!simActive) return;
            const dt = Math.min(2.0, Math.max(0.5, (deltaMs || 16.67) / 16.67));
            syncAnchors();

            // Cursor anti-gravity repulsion force (pushes freely in opposite direction)
            for (let i = 0; i < bodies.length; i++) {
              const b = bodies[i];
              if (pointerInside) {
                const px = b.hx + b.x * 0.45;
                const py = b.hy + b.y * 0.45;
                const dx = px - mouseX;
                const dy = py - mouseY;
                const dist = Math.hypot(dx, dy);
                if (dist < RADIUS) {
                  const nx = dist > 0.5 ? dx / dist : Math.cos(i * 1.15);
                  const ny = dist > 0.5 ? dy / dist : Math.sin(i * 1.15);
                  const falloff = Math.pow(1 - dist / RADIUS, 1.4);
                  const push = falloff * ACCEL * dt;
                  b.vx += nx * push;
                  b.vy += ny * push;
                  b.vRot += nx * falloff * 1.45 * dt;
                }
              }
            }

            // Subtle sibling pill bump so clusters scatter playfully without tangling
            for (let i = 0; i < bodies.length; i++) {
              for (let j = i + 1; j < bodies.length; j++) {
                const a = bodies[i];
                const b = bodies[j];
                const dx = (b.hx + b.x) - (a.hx + a.x);
                const dy = (b.hy + b.y) - (a.hy + a.y);
                const minDist = (a.r + b.r) * 0.88;
                const d = Math.hypot(dx, dy);
                if (d > 0.5 && d < minDist) {
                  const overlap = (minDist - d) * 0.12 * dt;
                  const nx = dx / d;
                  const ny = dy / d;
                  a.vx -= nx * overlap;
                  a.vy -= ny * overlap;
                  b.vx += nx * overlap;
                  b.vy += ny * overlap;
                }
              }
            }

            const dampPow = Math.pow(DAMPING, dt);
            let maxMotion = 0;

            for (let i = 0; i < bodies.length; i++) {
              const b = bodies[i];
              b.vx = (b.vx - b.x * SPRING_K * dt) * dampPow;
              b.vy = (b.vy - b.y * SPRING_K * dt) * dampPow;
              b.vRot = (b.vRot + (b.baseRot - b.rot) * 0.055 * dt) * dampPow;

              b.x += b.vx * dt;
              b.y += b.vy * dt;
              b.rot += b.vRot * dt;

              const mag = Math.hypot(b.x, b.y);
              if (mag > MAX_TRAVEL) {
                const ratio = MAX_TRAVEL / mag;
                b.x *= ratio;
                b.y *= ratio;
              }

              const scaleLift = 1 + Math.min(0.08, Math.hypot(b.vx, b.vy) * 0.008);
              gsap.set(b.badge, {
                x: b.x,
                y: b.y,
                rotation: b.rot,
                scale: scaleLift
              });

              maxMotion = Math.max(
                maxMotion,
                Math.abs(b.x),
                Math.abs(b.y),
                Math.abs(b.vx),
                Math.abs(b.vy)
              );
            }

            // Sleep physics loop once every pill settles smoothly back at rest
            if (!pointerInside && maxMotion < 0.04) {
              for (let i = 0; i < bodies.length; i++) {
                const b = bodies[i];
                b.x = 0;
                b.y = 0;
                b.vx = 0;
                b.vy = 0;
                b.rot = b.baseRot;
                b.vRot = 0;
                gsap.set(b.badge, { x: 0, y: 0, rotation: b.baseRot, scale: 1 });
              }
              simActive = false;
            }
          };

          window.addEventListener("pointermove", onMove, { passive: true });
          document.addEventListener("pointerleave", onLeave);
          gsap.ticker.add(tickPhysics);

          cleanups.push(() => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerleave", onLeave);
            gsap.ticker.remove(tickPhysics);
            stickerCluster.classList.remove("is-physics");
            gsap.set(badges, { clearProps: "transform" });
          });
        }
      }

      // =======================================================================
      // MAGNETIC DESKTOP CTA BUTTONS
      // =======================================================================
      if (!isTouch) {
        document.querySelectorAll("[data-magnetic]").forEach((btn) => {
          const onMove = (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
            gsap.to(btn, { x, y, duration: 0.28, ease: "power2.out" });
          };
          const onLeave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" });
          };
          btn.addEventListener("pointermove", onMove);
          btn.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            btn.removeEventListener("pointermove", onMove);
            btn.removeEventListener("pointerleave", onLeave);
          });
        });
      }

      // Subtle tablet adaptation note: reduce heavy hero scrub travel cleanly on 721-1023px
      const mmTablet = gsap.matchMedia();
      mmTablet.add(TABLET_BP, () => {
        if (heroChar) gsap.set(heroChar, { clearProps: "x" });
      });
      mmTablet.add(MOBILE_BP, () => {
        if (heroChar) gsap.set(heroChar, { clearProps: "x" });
      });
    });

    // Ensure accurate trigger coordinates after fonts & images finish settling
    const refreshTriggers = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    if (document.fonts?.ready) document.fonts.ready.then(refreshTriggers);
    if (document.readyState === "complete") {
      setTimeout(refreshTriggers, 60);
    } else {
      window.addEventListener("load", refreshTriggers, { once: true });
    }

    // Clean teardown on page unload to prevent memory leaks / duplicate RAF loops
    window.addEventListener("pagehide", () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) lenis.destroy();
    }, { once: true });
  }

  // Wait cleanly so components.js populates #site-footer-mount before footer triggers initialize
  document.addEventListener("DOMContentLoaded", () => {
    requestAnimationFrame(initMotionSystem);
  });
})();
