/* Thomson Plumbing — site layer. Loaded after _shared/premium2.js (which sets up Lenis, cursor,
   grain, [data-reveal], magnetic buttons, footer aurora + dots). Everything here degrades gracefully. */
(function () {
  const D = document, B = D.body, W = window;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  const hasGSAP = !!(W.gsap && W.ScrollTrigger);
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  W.scrollTo(0, 0);
  const lenis = () => W.__lenis;

  /* ---------------- line reveals for headings (split AFTER fonts so lines are true) ---------------- */
  const splits = [];
  function splitHeads() {
    if (!W.SplitType || reduce) { $$('[data-lines]').forEach(n => n.classList.add('nosplit')); return; }
    $$('[data-lines]').forEach(node => {
      const s = new SplitType(node, { types: 'lines', lineClass: 'split-line' });
      wrapLines(s); splits.push({ node, s });
      lineIO.observe(node);
    });
  }
  function wrapLines(s) {
    (s.lines || []).forEach(l => { const sp = D.createElement('span'); while (l.firstChild) sp.appendChild(l.firstChild); l.appendChild(sp); });
  }
  const lineIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const n = e.target; n.dataset.shown = '1';
    $$('.split-line', n).forEach((l, i) => setTimeout(() => l.classList.add('in'), i * 95));
    lineIO.unobserve(n);
  }), { rootMargin: '0px 0px -10% 0px', threshold: .2 });
  let lastW = innerWidth;
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - lastW) < 40) return; lastW = innerWidth;
    clearTimeout(splitHeads._t);
    splitHeads._t = setTimeout(() => splits.forEach(({ node, s }) => {
      s.split(); wrapLines(s);
      if (node.dataset.shown) $$('.split-line', node).forEach(l => l.classList.add('in'));
    }), 200);
  });

  /* ---------------- LOADER: pressure gauge fills, the real logo is plumbed together piece by piece,
     the frame runs like a pipe, water rises and leaves the wordmark behind, then the mark opens like a window ---------------- */
  const ld = $('#ld');
  let started = false;
  function start() {
    if (started) return; started = true;
    B.classList.remove('ld-on'); B.classList.add('ready');
    if (lenis()) lenis().start();
    D.dispatchEvent(new Event('ld:done'));
    if (hasGSAP) ScrollTrigger.refresh();
  }
  const fontsReady = (D.fonts && D.fonts.ready) ? D.fonts.ready : Promise.resolve();

  if (!ld || reduce) {
    if (ld) ld.remove();
    fontsReady.then(() => { splitHeads(); start(); });
  } else {
    if (lenis()) lenis().stop();
    const quick = sessionStorage.getItem('tp_seen') === '1';
    try { sessionStorage.setItem('tp_seen', '1'); } catch (e) {}
    const K = quick ? .55 : 1;
    const S0 = innerWidth < 720 ? 1.9 : 1.45;
    const g = $('#ldG'), gauge = $('#ldGauge'), arc = $('#ldArc'), drop = $('#ldDrop'),
      cap = $('#ldCap'), Lp = $('#ldL'), red = $('#ldRed'), ghost = $('.ld-ghost'),
      rip = $('#ldRip'), rip2 = $('#ldRip2'), frame = $('#ldFrame'), base = $('#ldBase'), head = $('#ldHead'),
      wave = $('#ldWavePath'), crest = $('#ldCrest'), water = $('#ldWater'), ring = $('#ldRing'),
      pctW = $('#ldPctWrap'), pctEl = $('#ldPct');
    const CX = 228, CY = 222.5, AR = 226, ARC = 2 * Math.PI * AR;
    const FL = frame.getTotalLength(), BL = base.getTotalLength();
    frame.style.strokeDasharray = FL; frame.style.strokeDashoffset = FL;
    base.style.strokeDasharray = BL; base.style.strokeDashoffset = BL;
    arc.style.strokeDasharray = ARC; arc.style.strokeDashoffset = ARC;

    const c01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
    const oCub = x => 1 - Math.pow(1 - x, 3);
    const ioCub = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const oBack = x => { const s = 1.55; return x <= 0 ? 0 : 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
    const seg = (t, a, b) => c01((t - a * K) / ((b - a) * K));
    const gT = (tx, s) => 'translate(' + tx.toFixed(2) + ' 0) translate(' + CX + ' ' + CY + ') scale(' + s.toFixed(4) + ') translate(' + (-CX) + ' ' + (-CY) + ')';
    g.setAttribute('transform', gT(472, S0));
    const placePct = () => { const r = gauge.getBoundingClientRect(); pctW.style.top = (r.bottom + 26) + 'px'; };
    placePct(); addEventListener('resize', placePct);
    const wavePath = (lvl, amp, ph, close) => {
      let d = 'M380 ' + (lvl + Math.sin(380 / 52 + ph) * amp).toFixed(1);
      for (let x = 400; x <= 1400; x += 20) d += ' L' + x + ' ' + (lvl + Math.sin(x / 52 + ph) * amp + Math.sin(x / 23 - ph * 1.7) * amp * .3).toFixed(1);
      return close ? d + ' L1400 470 L380 470Z' : d;
    };

    // real progress: fonts + hero photo + window load
    let loaded = 0; const total = 3, bump = () => { loaded++; };
    fontsReady.then(bump);
    const hi = new Image(); hi.onload = hi.onerror = bump; hi.src = 'assets/van-hero.webp';
    if (D.readyState === 'complete') bump(); else addEventListener('load', bump, { once: true });

    const MIN = quick ? 250 : 1050, CAP = quick ? 1400 : 3000, t0 = performance.now();
    setTimeout(() => { if (!started) { ld.remove(); start(); } }, 8500);
    let shown = 0, phase = 0, t1 = 0;
    (function frameFn(t) {
      const el = t - t0;
      if (phase === 0) {
        const lp = el > CAP ? 1 : loaded / total;
        const goal = Math.min(lp * 100, Math.min(100, el / MIN * 100));
        shown += Math.max((goal - shown) * (quick ? .25 : .1), Math.min(goal - shown, 1.1));
        if (goal >= 100 && shown > 99.5) shown = 100;
        const p = shown / 100, a = -Math.PI / 2 + p * Math.PI * 2;
        arc.style.strokeDashoffset = ARC * (1 - p);
        drop.setAttribute('cx', (CX + AR * Math.cos(a)).toFixed(1)); drop.setAttribute('cy', (CY + AR * Math.sin(a)).toFixed(1));
        pctEl.textContent = Math.round(shown);
        if (shown >= 100) { phase = 1; t1 = t; fontsReady.then(splitHeads); }
      } else {
        const e = t - t1;
        // gauge lets go
        const gf = seg(e, 0, 380);
        gauge.style.opacity = 1 - gf; pctW.style.opacity = 1 - gf; ghost.style.opacity = 1 - gf;
        gauge.setAttribute('transform', 'translate(' + CX + ' ' + CY + ') scale(' + (1 - gf * .18).toFixed(3) + ') translate(' + (-CX) + ' ' + (-CY) + ')');
        // three pieces of the real mark lock into the porthole
        const pc = oBack(seg(e, 40, 700)), pl = oBack(seg(e, 130, 790)), pr = oBack(seg(e, 230, 900));
        cap.setAttribute('transform', 'translate(0 ' + (-210 * (1 - pc)).toFixed(1) + ')');
        Lp.setAttribute('transform', 'translate(' + (-230 * (1 - pl)).toFixed(1) + ' 0)');
        red.setAttribute('transform', 'translate(' + (250 * (1 - pr)).toFixed(1) + ' 0)');
        // two ripples when the red piece seats
        [[rip, 560, 1350], [rip2, 700, 1600]].forEach(([c, a, b]) => {
          const r = seg(e, a, b);
          c.setAttribute('r', (187 + 190 * oCub(r)).toFixed(1));
          c.style.opacity = r > 0 && r < 1 ? (.75 * (1 - r)).toFixed(3) : 0;
        });
        // the mark slides home as the lockup forms
        const sl = ioCub(seg(e, 760, 1450));
        g.setAttribute('transform', gT(472 * (1 - sl), S0 + (1 - S0) * sl));
        // frame runs like a pipe: across and down in ink, back along the base in red
        const fr = ioCub(seg(e, 980, 1520)), br = ioCub(seg(e, 1440, 1820));
        frame.style.strokeDashoffset = FL * (1 - fr); base.style.strokeDashoffset = BL * (1 - br);
        let hp = null;
        if (fr > 0 && fr < 1) hp = frame.getPointAtLength(FL * fr); else if (br > 0 && br < 1) hp = base.getPointAtLength(BL * br);
        if (hp) { head.setAttribute('cx', hp.x.toFixed(1)); head.setAttribute('cy', hp.y.toFixed(1)); head.style.opacity = 1; } else head.style.opacity = 0;
        // water rises through the frame and leaves the wordmark behind
        const wr = seg(e, 1480, 2250), lvl = 414 - 392 * oCub(wr), amp = 11 * (1 - wr * .75), ph = e / 170;
        wave.setAttribute('d', wavePath(lvl, amp, ph, true));
        crest.setAttribute('d', wavePath(lvl, amp, ph, false));
        crest.style.opacity = wr > 0 && wr < 1 ? (.9 * Math.sin(Math.PI * wr)).toFixed(3) : 0;
        water.style.opacity = (.3 * (1 - seg(e, 2050, 2500))).toFixed(3);
        // the porthole opens: the mark becomes a window onto the site
        const ir = seg(e, 2480, 3420);
        if (ir > 0) {
          if (!started) { ld.classList.add('done'); start(); }
          const m = g.getScreenCTM(), x = m.a * CX + m.c * CY + m.e, y = m.b * CX + m.d * CY + m.f;
          const Rmax = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
          const R = Rmax * ioCub(ir), Rp = R.toFixed(1);
          const mk = 'radial-gradient(circle at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px, transparent ' + Rp + 'px, #000 ' + (R + 1.5).toFixed(1) + 'px)';
          ld.style.webkitMaskImage = mk; ld.style.maskImage = mk;
          const rr = R + 8;
          ring.style.cssText = 'opacity:' + (ir < .75 ? 1 : (1 - ir) / .25).toFixed(3) + ';width:' + (rr * 2) + 'px;height:' + (rr * 2) + 'px;transform:translate(' + (x - rr).toFixed(1) + 'px,' + (y - rr).toFixed(1) + 'px)';
          if (ir >= 1) { ld.remove(); return; }
        }
      }
      requestAnimationFrame(frameFn);
    })(t0);
  }

  /* ---------------- nav + mobile call bar ---------------- */
  const nav = $('#nav'), mbar = $('#mbar');
  const onScroll = () => {
    const y = W.scrollY;
    nav.classList.toggle('solid', y > 40);
    if (mbar) mbar.classList.toggle('show', y > innerHeight * .7);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // smooth anchor jumps through Lenis (offset for the fixed nav)
  D.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const tgt = $(id); if (!tgt) return;
    e.preventDefault();
    if (lenis()) lenis().scrollTo(tgt, { offset: id === '#top' ? 0 : -70, duration: 1.6 });
    else tgt.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------- hero photo stage: cards follow the mouse in depth and drift apart on scroll ---------------- */
  const stage = $('#heroStage');
  if (stage && !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const pls = $$('.pl', stage).map(e => ({ e, d: +e.dataset.depth || 20 }));
    let mx = 0, my = 0, cx = 0, cy = 0, vis = true;
    if (matchMedia('(hover:hover)').matches) addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    new IntersectionObserver(es => es.forEach(e => vis = e.isIntersecting)).observe(stage);
    (function loop() {
      if (vis) {
        cx += (mx - cx) * .06; cy += (my - cy) * .06;
        const sy = innerWidth > 1080 ? W.scrollY : 0;
        pls.forEach(p => { p.e.style.transform = 'translate3d(' + (-cx * p.d).toFixed(2) + 'px,' + (-cy * p.d - sy * p.d / 110).toFixed(2) + 'px,0)'; });
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------------- trust ticker: endless loop on the compositor (Web Animations), so scrolling can't stutter it.
     On desktop it surges with the scroll by nudging playbackRate; on touch it just glides. ---------------- */
  const tick = $('#tick'), tt = $('#tickTrack');
  const touch = matchMedia('(hover: none), (pointer: coarse)').matches;
  if (tick && tt && !reduce && tt.animate) {
    const BASE = .055;                       // px per ms
    let setW = 0, anim = null;
    const build = () => {
      const w = tt.firstElementChild.getBoundingClientRect().width;
      if (!w || Math.abs(w - setW) < 1) return;
      const D0 = anim ? anim.effect.getTiming().duration : 1, frac = anim ? ((anim.currentTime || 0) % D0) / D0 : 0;
      setW = w; const D = setW / BASE;
      const kf = [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + (-setW).toFixed(2) + 'px,0,0)' }];
      if (!anim) anim = tt.animate(kf, { duration: D, iterations: Infinity, easing: 'linear' });
      else { anim.effect.setKeyframes(kf); anim.effect.updateTiming({ duration: D }); anim.currentTime = frac * D; }
    };
    build(); fontsReady.then(build);
    let lastW = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; build(); } });
    new IntersectionObserver(es => es.forEach(e => { if (anim) e.isIntersecting ? anim.play() : anim.pause(); })).observe(tick);
    if (!touch) {
      let boost = 0, rate = 1, lastY = W.scrollY, raf = 0;
      const loop = () => {
        boost *= .93; rate += (1 + boost * 1.4 - rate) * .1;
        if (anim) anim.playbackRate = rate;
        if (boost > .02 || Math.abs(rate - 1) > .01) raf = requestAnimationFrame(loop);
        else { if (anim) anim.playbackRate = 1; raf = 0; }
      };
      addEventListener('scroll', () => {
        const dy = W.scrollY - lastY; lastY = W.scrollY;
        boost = Math.min(9, boost + Math.abs(dy) * .035);
        if (!raf) raf = requestAnimationFrame(loop);
      }, { passive: true });
    }
  }

  /* ---------------- objections: mark row as active when it enters ---------------- */
  const objIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); objIO.unobserve(e.target); } }), { threshold: .25 });
  $$('.obj').forEach(o => objIO.observe(o));

  /* ---------------- scroll-driven scenes (GSAP) ---------------- */
  if (hasGSAP && !reduce) {
    const mm = gsap.matchMedia();
    mm.add({ desk: '(min-width: 721px)', mob: '(max-width: 720px)' }, ctx => {
      const { desk } = ctx.conditions;

      // 1. pinned photo reveal: card opens to full bleed, words part, caption lands
      const ins = desk ? '20% 31% 20% 31%' : '26% 12% 26% 12%';
      const xtl = gsap.timeline({ scrollTrigger: { trigger: '#xp', start: 'top top', end: 'bottom bottom', scrub: .9 } });
      xtl.fromTo('#xpMedia', { clipPath: 'inset(' + ins + ' round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power1.inOut', duration: .72 }, 0)
        .fromTo('#xpMedia img', { scale: 1.32 }, { scale: 1, ease: 'none', duration: .9 }, 0)
        .to('#xpMedia', { '--shade': 1, duration: .25, ease: 'none' }, .62)
        .fromTo('#xpCap', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .22, ease: 'power2.out' }, .7)
        .to({}, { duration: .1 });
      if (desk) {
        xtl.fromTo('#xpL', { x: 0, opacity: 1 }, { x: () => -innerWidth * .32, opacity: 0, ease: 'power1.in', duration: .5 }, 0)
          .fromTo('#xpR', { x: 0, opacity: 1 }, { x: () => innerWidth * .32, opacity: 0, ease: 'power1.in', duration: .5 }, 0);
      }

      // 3. Russell photo drifts against the scroll
      gsap.fromTo('.rus-img img', { yPercent: -5, scale: 1.14 }, { yPercent: 5, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.rus-img', start: 'top bottom', end: 'bottom top', scrub: true } });

      // 4. real-work strip pans sideways while pinned (desktop); phones get a native swipe row
      if (desk) {
        const track = $('#hsTrack');
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#work', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .7, invalidateOnRefresh: true, anticipatePin: 1 } });
        $$('.hs-img img').forEach(img => gsap.fromTo(img, { xPercent: 6 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '#work', start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true } }));
      }

      // 5. the process pipe fills and lights each step
      const steps = $$('.step');
      if (desk) {
        gsap.fromTo('#stepsFill', { scaleX: 0 }, {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '#steps', start: 'top 72%', end: 'bottom 62%', scrub: .6, onUpdate: s => steps.forEach((st, i) => st.classList.toggle('lit', s.progress >= i / (steps.length - 1) * .97)) },
        });
      } else {
        steps.forEach(st => ScrollTrigger.create({ trigger: st, start: 'top 75%', onEnter: () => st.classList.add('lit') }));
      }
    });
    // recalc once fonts + images settle
    fontsReady.then(() => ScrollTrigger.refresh());
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    $$('.step').forEach(s => s.classList.add('lit'));
  }

  /* ---------------- review carousel: auto-rotating (compositor-driven, smooth while scrolling), draggable with
     inertia, infinite, one row. Drag/glide pause the animation and steer its currentTime directly. ---------------- */
  const car = $('#car'), track = $('#carTrack');
  if (car && track && track.animate) {
    const orig = [...track.children];
    orig.forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
    const SPEED = .042;                      // px per ms (about 42px a second)
    let period = 0, D = 1, anim = null;
    const kf = () => [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(' + (-period).toFixed(2) + 'px,0,0)' }];
    const pos = () => { const t = ((anim.currentTime || 0) % D + D) % D; return t / D * period; };   // px travelled (0..period)
    const setPos = px => { px = ((px % period) + period) % period; anim.currentTime = px / period * D; };
    const measure = () => {
      const p = track.children[orig.length].offsetLeft - orig[0].offsetLeft;
      if (!p || Math.abs(p - period) < 1) return;
      const frac = anim ? pos() / period : 0;
      period = p; D = period / SPEED;
      if (!anim) { anim = track.animate(kf(), { duration: D, iterations: Infinity, easing: 'linear' }); if (reduce) anim.pause(); }
      else { anim.effect.setKeyframes(kf()); anim.effect.updateTiming({ duration: D }); anim.currentTime = frac * D; }
    };
    measure(); fontsReady.then(measure); addEventListener('load', measure);
    let lastW = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; measure(); } });

    let drag = false, glideId = 0, hover = false, vis = true, rateId = 0, v = 0, lastX = 0, lastT = 0;
    // ease playbackRate toward a target (hover slows it to a stop, leaving resumes) — desktop only
    const rateTo = target => {
      cancelAnimationFrame(rateId);
      (function r() {
        const cur = anim.playbackRate, nx = cur + (target - cur) * .12;
        anim.playbackRate = Math.abs(target - nx) < .01 ? target : nx;
        if (anim.playbackRate !== target) rateId = requestAnimationFrame(r);
      })();
    };
    const resume = () => {
      if (drag || glideId || !vis || reduce) return;
      anim.playbackRate = hover ? 0 : 1; anim.play();
    };
    const glide = () => {
      let prev = performance.now();
      (function g(t) {
        const dt = Math.min(32, t - prev); prev = t;
        setPos(pos() - v * dt);
        v *= Math.pow(.94, dt / 16.7);
        if (Math.abs(v) > .01) glideId = requestAnimationFrame(g);
        else { glideId = 0; resume(); }
      })(prev);
    };
    new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; if (!anim) return; if (vis) resume(); else if (!drag) anim.pause(); })).observe(car);

    car.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button !== 0) return;
      drag = true; v = 0; cancelAnimationFrame(glideId); glideId = 0; cancelAnimationFrame(rateId);
      anim.pause(); lastX = e.clientX; lastT = performance.now();
      car.classList.add('drag'); try { car.setPointerCapture(e.pointerId); } catch (_) {}
    });
    car.addEventListener('pointermove', e => {
      if (!drag) return;
      const now = performance.now(), dx = e.clientX - lastX;
      setPos(pos() - dx);
      v = v * .6 + (dx / Math.max(1, now - lastT)) * .4;
      lastX = e.clientX; lastT = now;
    });
    const up = e => {
      if (!drag) return; drag = false; car.classList.remove('drag');
      if (performance.now() - lastT > 90) v = 0;
      v = Math.max(-3, Math.min(3, v));
      try { car.releasePointerCapture(e.pointerId); } catch (_) {}
      if (Math.abs(v) > .01) glide(); else resume();
    };
    car.addEventListener('pointerup', up); car.addEventListener('pointercancel', up); car.addEventListener('lostpointercapture', up);
    if (!touch) {
      car.addEventListener('mouseenter', () => { hover = true; if (!drag && !glideId) rateTo(0); });
      car.addEventListener('mouseleave', () => { hover = false; if (!drag && !glideId) { anim.play(); rateTo(1); } });
    }
    car.tabIndex = 0;
    car.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault(); cancelAnimationFrame(glideId); anim.pause();
      v = e.key === 'ArrowLeft' ? 1.1 : -1.1; glide();
    });
  }

  /* ---------------- footer: slow floating particles on top of the engine's aurora + dots ---------------- */
  $$('.fp i').forEach(p => {
    const r = Math.random;
    p.style.left = (2 + r() * 96).toFixed(1) + '%';
    p.style.setProperty('--s', (1.6 + r() * 3.2).toFixed(1) + 'px');
    p.style.setProperty('--d', (11 + r() * 12).toFixed(1) + 's');
    p.style.setProperty('--dl', (-r() * 20).toFixed(1) + 's');
    p.style.setProperty('--x', ((r() - .5) * 90).toFixed(0) + 'px');
    p.style.setProperty('--o', (.3 + r() * .6).toFixed(2));
  });
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
})();
