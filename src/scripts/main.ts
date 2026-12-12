import { aurora } from './aurora';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll<HTMLCanvasElement>('[data-aurora]').forEach(aurora);

// Pointer-follow highlight (nav panel, buttons, big footer link)
document.querySelectorAll<HTMLElement>('[data-glow], [data-spot]').forEach((el) => {
  const target = el.matches('[data-spot]') ? el.querySelector<HTMLElement>('.big-text')! : el;
  el.addEventListener('pointermove', (e) => {
    const r = target.getBoundingClientRect();
    target.style.setProperty('--x', `${e.clientX - r.left}px`);
    target.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
});

// Skeletons: until an avatar has loaded, its circle shimmers; the picture then fades in
const skeleton = (img: HTMLImageElement) => {
  const host = img.closest('.ava') ?? img;
  const done = () => { img.classList.remove('is-loading'); host.classList.add('is-ready'); };
  host.classList.remove('is-ready');
  if (img.complete && img.naturalWidth) return done();
  img.classList.add('is-loading');
  img.addEventListener('load', done, { once: true });
  img.addEventListener('error', done, { once: true });
};
document.querySelectorAll<HTMLImageElement>('.ava img, .chat img').forEach(skeleton);

// Hero counters count up once after the first screen settles
if (!reduce) document.querySelectorAll<HTMLElement>('[data-count]').forEach((counter) => {
  const target = +counter.dataset.count!;
  counter.textContent = '0';
  setTimeout(() => {
    const t0 = performance.now(), dur = 1400;
    const step = (t: number) => { const k = Math.min(1, (t - t0) / dur); counter.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, 900);
});

// Big decorative "?" in FAQ: the light follows the cursor anywhere over the section
const faqSec = document.getElementById('faq');
const faqMark = faqSec?.querySelector<HTMLElement>('.faq-mark span');
if (faqSec && faqMark) faqSec.addEventListener('pointermove', (e) => {
  const r = faqMark.getBoundingClientRect();
  faqMark.style.setProperty('--x', `${e.clientX - r.left}px`);
  faqMark.style.setProperty('--y', `${e.clientY - r.top}px`);
});

// 404: show the address the visitor tried, like a search query
const errPath = document.querySelector<HTMLElement>('[data-err-path]');
if (errPath) { let p = location.pathname; try { p = decodeURI(p); } catch {} errPath.textContent = location.host + p; }

// 404: the faint code lights up around the cursor/finger
const errCode = document.querySelector<HTMLElement>('[data-err-code] span');
if (errCode) addEventListener('pointermove', (e) => {
  const r = errCode.getBoundingClientRect();
  errCode.style.setProperty('--x', `${e.clientX - r.left}px`);
  errCode.style.setProperty('--y', `${e.clientY - r.top}px`);
});

// Top bar pins to the top once the hero's own bar has scrolled away; the current section is highlighted
const topbar = document.querySelector<HTMLElement>('[data-topbar]');
if (topbar) {
  const space = document.querySelector<HTMLElement>('.nav-space')!;
  const pin = () => topbar.classList.toggle('is-fixed', space.getBoundingClientRect().bottom < 0);
  addEventListener('scroll', pin, { passive: true }); pin();
  const links = [...topbar.querySelectorAll<HTMLAnchorElement>('.menu a')];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((l) => l.classList.toggle('active', l.hash === `#${e.target.id}`));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((l) => { const t = document.querySelector(l.hash); if (t) spy.observe(t); });
}

// Hero brand shape drifts a little after the cursor
const heroMark = document.querySelector<HTMLElement>('[data-hero-mark]');
const heroBox = document.querySelector<HTMLElement>('.hero');
if (heroMark && heroBox && !reduce) {
  heroBox.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = heroBox.getBoundingClientRect();
    heroMark.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - .5) * -28}px`);
    heroMark.style.setProperty('--my', `${((e.clientY - r.top) / r.height - .5) * -20}px`);
  });
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('.reveal, [data-fan]').forEach((el) => io.observe(el));

// Capsule labels type in letter by letter, as in the original
const typer = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  typer.unobserve(e.target);
  const el = e.target as HTMLElement, text = el.dataset.type || '';
  if (reduce) return;
  let i = 0; el.textContent = ''; el.classList.add('typing');
  const t = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) { clearInterval(t); setTimeout(() => el.classList.remove('typing'), 1200); } }, 70);
}), { rootMargin: '0px 0px -15% 0px' });
document.querySelectorAll('[data-type]').forEach((el) => typer.observe(el));

// Fan of cards (desktop): cards spread apart around the hovered one
const fan = document.querySelector<HTMLElement>('[data-fan]');
if (fan) {
  const cards = [...fan.querySelectorAll<HTMLElement>('.card:not(.card-clone)')];
  const angles = [-5, 4, -3, 5, -4, 3];
  // Desktop fan: the second card is lifted by default
  const DEFAULT = 1;
  let active: number | null = DEFAULT;
  // Mobile: cards run as a marquee (CSS); clear desktop fan styles
  const mobile = () => { cards.forEach((c) => { c.style.transform = ''; c.style.zIndex = ''; c.classList.remove('on'); }); };
  const layout = () => {
    if (innerWidth <= 1080) { mobile(); return; }
    // Leave room for the ±110px hover shift so no card leaves the container.
    const n = cards.length, step = Math.min(170, (fan.clientWidth - 340 - 220) / (n - 1));
    cards.forEach((c, i) => {
      const on = active === i;
      const shift = active === null || on ? 0 : i < active ? -110 : 110;
      c.classList.toggle('on', on);
      c.style.zIndex = on ? '10' : String(i);
      c.style.transitionDelay = active === null || on ? '0s' : `${Math.abs(i - active) * 0.04}s`;
      c.style.transform = `translateX(${(i - (n - 1) / 2) * step + shift}px) rotate(${on ? 0 : angles[i % angles.length]}deg)`;
    });
  };
  cards.forEach((c, i) => {
    c.addEventListener('pointerenter', () => { active = i; layout(); });
    c.addEventListener('focus', () => { active = i; layout(); });
    c.addEventListener('blur', () => { active = DEFAULT; layout(); });
  });
  fan.addEventListener('pointerleave', () => { active = DEFAULT; layout(); });
  addEventListener('resize', layout);
  layout();
}

// Mobile side menu: closes by button, backdrop, link, Escape or swipe to the right
const root = document.documentElement;
const sheet = document.getElementById('sheet');
const opener = document.querySelector<HTMLButtonElement>('[data-menu-open]');
if (sheet && opener) {
  const setOpen = (open: boolean) => {
    root.classList.toggle('menu-open', open);
    sheet.toggleAttribute('inert', !open);
    opener.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) sheet.focus({ preventScroll: true }); else opener.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
  };
  opener.addEventListener('click', () => setOpen(true));
  document.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) setOpen(false); });
  let x0: number | null = null, dx = 0;
  sheet.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; dx = 0; sheet.style.transition = 'none'; }, { passive: true });
  sheet.addEventListener('touchmove', (e) => { if (x0 === null) return; dx = Math.max(0, e.touches[0].clientX - x0); sheet.style.setProperty('--drag', `${dx}px`); }, { passive: true });
  sheet.addEventListener('touchend', () => {
    sheet.style.transition = ''; sheet.style.setProperty('--drag', '0px');
    if (dx > 80) setOpen(false);
    x0 = null;
  });
}

// Portfolio lightbox
const box = document.querySelector<HTMLDialogElement>('[data-lightbox]');
const items = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery] button')];
if (box && items.length) {
  const img = box.querySelector('img')!, title = box.querySelector('b')!;
  let idx = 0;
  const show = (i: number) => {
    idx = (i + items.length) % items.length;
    const b = items[idx];
    if (img.getAttribute('src') !== b.dataset.src) { img.classList.add('is-loading'); img.classList.remove('is-ready'); img.src = b.dataset.src!; skeleton(img); } img.alt = `Аватарка для Telegram-канала ${b.dataset.name}`; title.textContent = b.dataset.name!;
  };
  items.forEach((b, i) => b.addEventListener('click', () => { show(i); box.showModal(); }));
  box.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => show(idx + Number(b.dataset.step))));
  box.querySelector('[data-close]')!.addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
  box.addEventListener('close', () => items[idx].focus({ preventScroll: true, focusVisible: false } as FocusOptions));
  // Swipe on the image: it follows the finger, flies off, and the next work slides in from the other side
  let sx: number | null = null, sy = 0, dx = 0, busy = false, horiz: boolean | null = null;
  const setDrag = (x: number, anim: boolean) => {
    img.style.transition = anim ? 'transform .28s cubic-bezier(.2,.8,.2,1), opacity .28s' : 'none';
    img.style.transform = x ? `translateX(${x}px) rotate(${x / 30}deg)` : '';
    img.style.opacity = String(1 - Math.min(Math.abs(x) / 400, 0.5));
  };
  img.addEventListener('touchstart', (e) => { if (busy) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; horiz = null; }, { passive: true });
  img.addEventListener('touchmove', (e) => {
    if (sx === null) return;
    const mx = e.touches[0].clientX - sx, my = e.touches[0].clientY - sy;
    if (horiz === null && Math.abs(mx) + Math.abs(my) > 8) horiz = Math.abs(mx) > Math.abs(my);
    if (!horiz) return;
    dx = mx; setDrag(dx, false);
  }, { passive: true });
  img.addEventListener('touchend', () => {
    if (sx === null) return; sx = null;
    if (!horiz) return;
    if (Math.abs(dx) < 60) { setDrag(0, true); return; }
    const dir = dx < 0 ? 1 : -1; busy = true;
    setDrag(-dir * innerWidth, true);
    setTimeout(() => {
      show(idx + dir);
      setDrag(dir * innerWidth * 0.6, false);
      requestAnimationFrame(() => requestAnimationFrame(() => { setDrag(0, true); setTimeout(() => { busy = false; }, 280); }));
    }, 220);
  });
  box.addEventListener('close', () => { img.style.transform = ''; img.style.opacity = ''; busy = false; });
}

// FAQ: smooth open/close
document.querySelectorAll<HTMLDetailsElement>('.faq-item').forEach((d) => {
  const summary = d.querySelector('summary')!, body = d.querySelector<HTMLElement>('.faq-body')!;
  let anim: Animation | null = null;
  summary.addEventListener('click', (e) => {
    if (reduce) return;
    e.preventDefault();
    const from = body.offsetHeight; // current height, also mid-animation
    anim?.cancel();
    if (d.open && !d.classList.contains('closing')) {
      d.classList.add('closing');
      anim = body.animate([{ height: `${from}px`, opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'ease' });
      anim.onfinish = () => { d.open = false; d.classList.remove('closing'); anim = null; };
    } else {
      // closed, or clicked again while closing: open from wherever it is now
      const start = d.classList.contains('closing') ? from : 0;
      d.classList.remove('closing');
      d.open = true;
      anim = body.animate([{ height: `${start}px`, opacity: start ? 1 : 0 }, { height: `${body.scrollHeight}px`, opacity: 1 }], { duration: 300, easing: 'ease' });
      anim.onfinish = () => { anim = null; };
    }
  });
});


// 3D tilt + soft spotlight on avatars (vanilla port of the 21st.dev "Tilt" + "Spotlight" from Motion Primitives)
// checked on every move, so the effect comes back when a mouse appears without a reload
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
if (!reduce) {
  const F = 12; // max rotation, degrees
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    let tx = 0, ty = 0, x = 0, y = 0, vx = 0, vy = 0, raf = 0;
    const tick = () => {
      // light spring: stiffness + damping
      vx = (vx + (tx - x) * 0.14) * 0.72; vy = (vy + (ty - y) * 0.14) * 0.72;
      x += vx; y += vy;
      el.style.setProperty('--rx', `${(-2 * F * y).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(2 * F * x).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
      if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > 0.0005) raf = requestAnimationFrame(tick);
      else { raf = 0; if (!tx && !ty) el.classList.remove('tilting'); }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !finePointer.matches) return;
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add('tilting'); kick();
    });
    el.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
  });
}


// Chat-list mock: a new chat rises to the top every few seconds, like a live Telegram feed
const feed = document.querySelector<HTMLElement>('[data-feed]');
if (feed && !reduce) {
  let visible = false, hover = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(feed);
  feed.addEventListener('pointerenter', () => { hover = true; });
  feed.addEventListener('pointerleave', () => { hover = false; });
  setInterval(() => {
    if (!visible || hover || document.hidden) return;
    const li = feed.lastElementChild as HTMLElement;
    const d = new Date();
    li.querySelector('time')!.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const badge = li.querySelector('i');
    if (badge) badge.textContent = String(Number(badge.textContent || 0) + 1 + Math.floor(Math.random() * 3));
    li.classList.remove('enter'); void li.offsetWidth; li.classList.add('enter');
    feed.prepend(li);
  }, 2600);
}

// First-visit gift: shown once, after the visitor has shown interest (time on page, scroll depth or leaving the tab).
// After "Не сейчас" it stays away for 14 days; after the visitor takes the code it never comes back. ?gift forces it.
const gift = document.querySelector<HTMLDialogElement>('[data-gift]');
if (gift) {
  const KEY = 'tgdizy-gift';
  const card = gift.querySelector<HTMLElement>('[data-gift-card]')!;
  const status = gift.querySelector<HTMLElement>('.gift-status')!;
  const codeBtn = gift.querySelector<HTMLButtonElement>('[data-gift-copy]')!;
  const code = codeBtn.querySelector('b')!.textContent!.trim();
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } };
  const save = (state: string) => { try { localStorage.setItem(KEY, JSON.stringify({ state, at: Date.now() })); } catch { /* private mode: just show once per visit */ } };
  const saved = read();
  const due = !saved || (saved.state === 'closed' && Date.now() - saved.at > 14 * 864e5);
  const forced = new URLSearchParams(location.search).has('gift');
  let shown = false, auroraOn = false;

  const busy = () => root.classList.contains('menu-open') || !!document.querySelector('dialog[open]:not([data-gift])');
  const open = () => {
    if (shown) return;
    if (busy()) { setTimeout(open, 2000); return; }
    shown = true; cleanup();
    gift.showModal();
    if (!auroraOn) { const c = gift.querySelector<HTMLCanvasElement>('[data-gift-aurora]'); if (c) aurora(c); auroraOn = true; }
    requestAnimationFrame(() => requestAnimationFrame(() => gift.classList.add('is-in')));
  };
  const close = (state = 'closed') => {
    if (!gift.open) return;
    save(state);
    gift.classList.remove('is-in');
    setTimeout(() => { gift.close(); card.style.removeProperty('--drag'); }, reduce ? 0 : 380);
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); }
    catch { const t = document.createElement('textarea'); t.value = code; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    codeBtn.classList.add('copied'); status.textContent = 'Код скопирован';
    setTimeout(() => { codeBtn.classList.remove('copied'); status.textContent = ''; }, 2200);
  };
  codeBtn.addEventListener('click', copy);
  gift.querySelector('[data-gift-go]')!.addEventListener('click', () => { copy(); setTimeout(() => close('claimed'), 300); });
  gift.querySelectorAll('[data-gift-close]').forEach((b) => b.addEventListener('click', () => close()));
  gift.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  gift.addEventListener('click', (e) => { if (e.target === gift) close(); });

  // Bottom sheet on phones: drag down to dismiss
  let y0: number | null = null, dy = 0;
  card.addEventListener('touchstart', (e) => { if ((e.target as HTMLElement).closest('a,button:not(.gift-handle)') && !(e.target as HTMLElement).closest('.gift-art')) return; y0 = e.touches[0].clientY; dy = 0; card.style.transition = 'none'; }, { passive: true });
  card.addEventListener('touchmove', (e) => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); card.style.setProperty('--drag', `${dy}px`); }, { passive: true });
  card.addEventListener('touchend', () => { if (y0 === null) return; card.style.transition = ''; y0 = null; if (dy > 90) close(); else card.style.setProperty('--drag', '0px'); });

  // Scenario. Time counts only while the tab is open in front of the visitor.
  //  1. Never in the first 15 s: let them look around first.
  //  2. They have scrolled past the portfolio (seen the works, warmed up) -> show.
  //  3. Or they stay 45 s without getting that far -> show.
  //  4. They are about to leave: mouse heads for the tab bar (desktop) or a fast flick back up (phone) -> show.
  //  5. They already pressed a Telegram button this visit -> don't bother them.
  const MIN = 15000, LONG = 45000;
  const works = document.getElementById('works');
  let active = 0, lastTick = performance.now(), wantAfterMin = false, lastY = scrollY, lastT = performance.now();
  const tick = setInterval(() => {
    const now = performance.now();
    if (document.visibilityState === 'visible') active += now - lastTick;
    lastTick = now;
    if (active >= LONG || (wantAfterMin && active >= MIN)) open();
  }, 1000);
  const pastWorks = () => !!works && works.getBoundingClientRect().bottom < innerHeight * 0.5;
  const onScroll = () => {
    if (pastWorks()) { wantAfterMin = true; if (active >= MIN) open(); }
    const now = performance.now(), v = (lastY - scrollY) / Math.max(1, now - lastT); // px per ms, upward
    if (v > 2.5 && scrollY > innerHeight && active >= 20000 && matchMedia('(pointer: coarse)').matches) open();
    lastY = scrollY; lastT = now;
  };
  const onLeave = (e: MouseEvent) => { if (!e.relatedTarget && e.clientY <= 0 && active >= 10000) open(); };
  const onOrder = (e: Event) => { if ((e.target as HTMLElement).closest('a[href*="t.me/"]') && !(e.target as HTMLElement).closest('[data-gift]')) { try { sessionStorage.setItem(KEY, '1'); } catch {} cleanup(); } };
  function cleanup() { clearInterval(tick); removeEventListener('scroll', onScroll); document.removeEventListener('mouseout', onLeave); document.removeEventListener('click', onOrder, true); }
  let ordered = false; try { ordered = !!sessionStorage.getItem(KEY); } catch {}
  if (forced) { cleanup(); setTimeout(open, 600); }
  else if (due && !ordered) {
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseout', onLeave);
    document.addEventListener('click', onOrder, true);
  } else cleanup();
}


// Liquid text: phrases morph one into the next, then rest (as the 21st "Liquid Text" component)
document.querySelectorAll<HTMLElement>('[data-morph]').forEach((root) => {
  if (reduce) return;
  const texts = root.dataset.morph!.split('|');
  const [a, b] = root.children as unknown as HTMLElement[];
  const MORPH = 1.6, REST = 2.8;
  let i = 0, morph = 0, cooldown = REST, last = performance.now(), running = false;
  const paint = (f: number) => {
    b.style.filter = `blur(${Math.min(8 / f - 8, 100)}px)`; b.style.opacity = `${Math.pow(f, .4) * 100}%`;
    const g = 1 - f;
    a.style.filter = `blur(${Math.min(8 / g - 8, 100)}px)`; a.style.opacity = `${Math.pow(g, .4) * 100}%`;
    a.textContent = texts[i % texts.length]; b.textContent = texts[(i + 1) % texts.length];
  };
  const frame = (now: number) => {
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    cooldown -= dt;
    if (cooldown <= 0) {
      morph -= cooldown; cooldown = 0;
      let f = morph / MORPH;
      if (f >= 1) { f = 1; cooldown = REST; }
      paint(f);
      if (f === 1) { i++; morph = 0; a.textContent = texts[i % texts.length]; a.style.filter = 'none'; a.style.opacity = '100%'; b.style.opacity = '0%'; }
    }
    if (running) requestAnimationFrame(frame);
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    else if (!e.isIntersecting) running = false;
  }).observe(root);
});

// Letters / words blur in from above once they scroll into view (as in the 21st "Portfolio Hero")
if (!reduce) {
  const blurIo = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); blurIo.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll<HTMLElement>('[data-blur-text]').forEach((el) => { el.classList.add('armed'); blurIo.observe(el); });
}


