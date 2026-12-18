// templates/thomson.mjs — long-form, conversion-led page for a local trade business.
// Rides on the shared engine (_shared/premium2.css/js: Lenis, reveals, grain, cursor, footer aurora + dots)
// and adds its own layer (assets/site.css + assets/site.js): water-fill loader, pinned photo reveal,
// objection rows with real reviews, horizontal work strip, draggable review carousel, dark map.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hl = (s) => s.replace(/==(.+?)==/g, '<mark>$1</mark>');
const strip = (s) => s.replace(/<[^>]+>/g, '');
const initials = (n) => n.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

const G = `<svg class="g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
const STARS = `<span class="stars" aria-label="5 out of 5 stars">${'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 5.9L10 14.8l-5.4 2.9 1.2-5.9L1.4 7.7l6-.7z"/></svg>'.repeat(5)}</span>`;
const PHONE_I = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>`;
const TKM = `<svg class="tk-mark" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="21"/><path d="M36 21h6v79H0V37.4h36z"/><rect class="r" x="58" y="37.4" width="42" height="62.6"/></svg>`;
const ARROW = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>`;

// Google's own default-avatar palette, picked per name so each reviewer keeps a colour
const AVC = ['oklch(0.453 0.199 313)', 'oklch(0.566 0.101 182.5)', 'oklch(0.631 0.197 40.3)', 'oklch(0.451 0.157 271.6)', 'oklch(0.531 0.202 5.6)', 'oklch(0.523 0.135 144.2)', 'oklch(0.522 0.036 227.9)', 'oklch(0.485 0.053 40.7)', 'oklch(0.551 0.139 245.4)'];
const avc = (n) => AVC[[...n].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7) % AVC.length];
const first = (n) => (n.replace(/[^A-Za-z0-9]/g, '')[0] || '?').toUpperCase();
const rvCard = (r, cls = 'rv') => `<figure class="${cls}">
      <div class="rv-top"><span class="av" style="--avc:${avc(r.name)}" aria-hidden="true">${esc(first(r.name))}</span><div class="rv-who"><b>${esc(r.name)}</b><span class="rv-src">${r.meta ? esc(r.meta) + ' · ' : ''}Google review</span></div>${G}</div>
      <div class="rv-stars">${STARS}</div>
      <blockquote>${hl(r.text)}</blockquote>
    </figure>`;

export const page = (c) => {
  const b = c.biz;
  const v = Date.now().toString(36);   // cache-bust on every build
  const tel = `tel:${b.tel}`, sms = `sms:${b.tel}`, mail = `mailto:${b.email}`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'Plumber', name: b.name, url: 'https://www.thomsonplumbing.ca/',
    telephone: b.phone, email: b.email, image: 'assets/og.jpg', priceRange: '$$',
    founder: { '@type': 'Person', name: b.owner },
    address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: b.region, postalCode: b.postal, addressCountry: 'CA' },
    geo: { '@type': 'GeoCoordinates', latitude: b.lat, longitude: b.lng },
    areaServed: b.areas.map(a => ({ '@type': 'City', name: a })),
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '16:30' }],
    sameAs: [b.facebook, b.instagram],
  };

  return `<!DOCTYPE html><html lang="en-CA"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(b.name)} | Red Seal Plumber in Moncton, Dieppe, Riverview &amp; Shediac</title>
<meta name="description" content="Red Seal licensed plumber serving Moncton, Dieppe, Riverview and Shediac. Answers the phone, shows up on time, upfront pricing, 24/7 emergency line. 5.0 stars from ${b.reviewCount} Google reviews.">
<meta name="theme-color" content="#F7F3EE">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(b.name)} | The Moncton plumber who actually picks up">
<meta property="og:description" content="Red Seal licensed. Upfront pricing. 24/7 emergency line. 5.0 stars from ${b.reviewCount} Google reviews.">
<meta property="og:image" content="assets/og.jpg">
<link rel="icon" type="image/png" href="assets/favicon.png"><link rel="apple-touch-icon" href="assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/van-hero.webp">
<link rel="stylesheet" href="_shared/premium2.css?v=${v}">
<link rel="stylesheet" href="assets/site.css?v=${v}">
<style>:root{--bg:${c.bg};--bg2:${c.bg2};--ink:${c.ink};--muted:${c.muted};--paper:${c.paper};--paper-ink:${c.paperInk};--accent:${c.accent};--accent-hi:${c.accentHi};--disp:${c.disp};--serif:${c.serif};--sans:${c.sans}}</style>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head><body class="ld-on">

<!-- ============ LOADER: the real logo is plumbed together, piece by piece, then opens like a window ============ -->
<div class="ld" id="ld" aria-hidden="true">
  <div class="ld-glow"></div>
  <svg class="ld-svg" id="ldSvg" viewBox="0 0 1400 443" overflow="visible">
    <defs>
      <clipPath id="ldDisc"><circle cx="228" cy="222.5" r="187"/></clipPath>
      <clipPath id="ldWave"><path id="ldWavePath" d="M380 460H1400V470H380Z"/></clipPath>
      <filter id="ldBloom" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g id="ldG" transform="translate(472 0) translate(228 222.5) scale(1.45) translate(-228 -222.5)">
      <!-- pressure gauge (loading progress) -->
      <g id="ldGauge">
        <circle class="ld-track" cx="228" cy="222.5" r="226"/>
        <circle class="ld-ticks" cx="228" cy="222.5" r="254"/>
        <circle class="ld-arc" id="ldArc" cx="228" cy="222.5" r="226" transform="rotate(-90 228 222.5)"/>
        <circle class="ld-drop" id="ldDrop" r="11" filter="url(#ldBloom)"/>
      </g>
      <circle class="ld-ripple" id="ldRip" cx="228" cy="222.5" r="187"/>
      <circle class="ld-ripple" id="ldRip2" cx="228" cy="222.5" r="187"/>
      <!-- the mark: three real pieces slide into the porthole -->
      <g clip-path="url(#ldDisc)">
        <g class="ld-ghost"><rect x="30" y="30" width="400" height="83.5"/><rect x="176" y="113.5" width="22.5" height="300"/><rect x="30" y="175.5" width="168.5" height="240"/><rect x="258.5" y="175.5" width="170" height="240"/></g>
        <rect class="ld-ink" id="ldCap" transform="translate(0 -210)" x="30" y="30" width="400" height="83.5"/>
        <path class="ld-ink" id="ldL" transform="translate(-230 0)" d="M176 113.5H198.5V420H30V175.5H176Z"/>
        <rect class="ld-red" id="ldRed" transform="translate(250 0)" x="258.5" y="175.5" width="170" height="245"/>
      </g>
      <!-- the frame runs like a pipe: across, down, and back in red -->
      <path class="ld-frame" id="ldFrame" d="M228 41H1364V409.5"/>
      <path class="ld-frame red" id="ldBase" d="M1358.5 404H258.5"/>
      <circle class="ld-head" id="ldHead" r="9" filter="url(#ldBloom)"/>
      <!-- water rises inside the frame and leaves the wordmark behind -->
      <g clip-path="url(#ldWave)">
        <rect class="ld-water" id="ldWater" x="420" y="47" width="937" height="351"/>
        <image href="assets/logo-word.webp" x="418" y="74" width="934" height="304"/>
      </g>
      <path class="ld-crest" id="ldCrest" d=""/>
    </g>
  </svg>
  <div class="ld-ring" id="ldRing"></div>
  <div class="ld-pct" id="ldPctWrap"><span id="ldPct">0</span><small>PSI</small><em>Building pressure</em></div>
  <div class="ld-meta"><span>Moncton, New Brunswick</span><span>Red Seal Licensed</span></div>
</div>

<nav id="nav" class="nav" aria-label="Main">
  <a class="nav-logo" href="#top" aria-label="${esc(b.name)}, back to top"><img src="assets/logo-dark.webp" alt="${esc(b.name)}" width="1400" height="443"></a>
  <div class="nav-links"><a href="#worries">Your worries</a><a href="#russell">About</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#contact">Contact</a></div>
  <a class="nav-cta" href="${tel}" data-magnetic><span class="live"></span>${PHONE_I}<span>${esc(b.phone)}</span></a>
</nav>

<main>
<!-- ============ HERO ============ -->
<section class="hero" id="top">
  <div class="hero-bg" aria-hidden="true"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><span class="hero-grid-bg"></span></div>
  <div class="wrap hero-in">
    <div class="hero-copy">
      <a class="rating h-in" href="#reviews">${G}${STARS}<b>${b.rating}</b><span>from ${b.reviewCount} Google reviews</span></a>
      <h1 class="hero-h">${c.hero.lines.map(l => `<span class="ln"><span>${l}</span></span>`).join('')}</h1>
      <p class="hero-lede h-in">${c.hero.lede}</p>
      <div class="hero-ctas h-in">
        <a class="btn btn-red" href="${tel}" data-magnetic>${PHONE_I}<span>${esc(c.hero.cta)}</span></a>
        <a class="btn btn-ghost" href="#worries"><span>${esc(c.hero.cta2)}</span>${ARROW}</a>
      </div>
    </div>
    <div class="hero-stage" id="heroStage" aria-label="Real Thomson Plumbing photos">
      ${c.hero.cards.map((k, i) => `<figure class="hc hc${i + 1}"><div class="pl" data-depth="${[18, 34, 24][i]}"><div class="fl"><img src="assets/${k.img}" alt="${esc(k.alt)}" width="${k.w}" height="${k.h}"${i === 1 ? '' : ' loading="lazy"'}></div></div></figure>`).join('')}
      <div class="hchip hchip-rv"><div class="pl" data-depth="46"><div class="fl">
        <div class="hrv-top"><span class="av" style="--avc:${avc(c.hero.chip.name)}" aria-hidden="true">${esc(first(c.hero.chip.name))}</span><div class="rv-who"><b>${esc(c.hero.chip.name)}</b><span class="rv-src">Google review</span></div>${G}</div>
        <div class="rv-stars">${STARS}</div>
        <p>${esc(c.hero.chip.text)}</p>
      </div></div></div>
      <div class="hchip hchip-seal"><div class="pl" data-depth="40"><div class="fl"><img src="assets/red-seal.webp" alt="" width="420" height="437"><span><b>Red Seal</b>Licensed plumber</span></div></div></div>
      <div class="hchip hchip-live"><div class="pl" data-depth="30"><div class="fl"><span class="live"></span><span>Russell answers his own phone</span></div></div></div>
    </div>
  </div>
  <div class="tick h-in" id="tick" aria-label="${c.hero.ticker.map(esc).join(', ')}">
    <div class="tick-track" id="tickTrack" aria-hidden="true">${[0, 1, 2].map(() => `<div class="tick-set">${c.hero.ticker.map(t => `<span class="tick-i">${esc(t)}</span>${TKM}`).join('')}</div>`).join('')}</div>
  </div>
</section>

<!-- ============ PINNED PHOTO REVEAL (real gallery photo) ============ -->
<section class="xp" id="xp" aria-label="Recent work">
  <div class="xp-pin">
    <div class="xp-media" id="xpMedia"><img src="assets/spa-bath.webp" alt="${esc(c.reveal.alt)}" width="2200" height="1546"></div>
    <div class="xp-side xp-l" id="xpL">${esc(c.reveal.l)}</div>
    <div class="xp-side xp-r" id="xpR">${esc(c.reveal.r)}</div>
    <div class="xp-cap" id="xpCap"><div class="k">${esc(c.reveal.k)}</div><h2>${c.reveal.h}</h2></div>
  </div>
</section>

<!-- ============ PAIN ============ -->
<section class="pain blk">
  <div class="wrap">
    <div class="k" data-reveal>${esc(c.pain.k)}</div>
    <h2 class="d sec-h" data-lines>${c.pain.h}</h2>
    <ul class="pain-list">${c.pain.lines.map((l, i) => `<li data-reveal style="transition-delay:${(i % 2) * 90}ms"><span class="px" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></span><span>${esc(l)}</span></li>`).join('')}</ul>
    <p class="pain-close" data-reveal>${c.pain.close}</p>
  </div>
</section>

<!-- ============ THE NINE WORRIES ============ -->
<section class="obj-sec blk" id="worries">
  <div class="wrap">
    <header class="obj-head">
      <div class="k" data-reveal>${esc(c.objK)}</div>
      <h2 class="d sec-h" data-lines>${c.objH}</h2>
      <p class="sub" data-reveal>${G}<span>${esc(c.objSub)}</span></p>
    </header>
    ${c.objections.map((o, i) => `<article class="obj">
      <div class="obj-q">
        <div class="obj-n"><span>${String(i + 1).padStart(2, '0')}</span><i></i><em>of ${String(c.objections.length).padStart(2, '0')}</em></div>
        <h3 data-reveal>“${esc(o.q)}”</h3>
      </div>
      <div class="obj-a">
        <p class="obj-lead" data-reveal>${o.lead}</p>
        <p class="obj-p" data-reveal>${o.body}</p>
        <div class="obj-rv">${o.reviews.slice(0, 2).map(r => rvCard(r, 'rv" data-reveal="')).join('')}</div>
      </div>
    </article>`).join('\n    ')}
    <div class="obj-cta" data-reveal>
      <p>Nine worries. Nine answers. <em>One number.</em></p>
      <a class="btn btn-red" href="${tel}" data-magnetic>${PHONE_I}<span>Call or text ${esc(b.phone)}</span></a>
    </div>
  </div>
</section>

<!-- ============ MEET RUSSELL ============ -->
<section class="rus blk" id="russell">
  <div class="wrap rus-grid">
    <div class="rus-media" data-reveal>
      <div class="rus-img"><img src="assets/van-side.webp" alt="The Thomson Plumbing van, branded Commercial &amp; Residential, parked in a Moncton neighbourhood" width="1271" height="952" loading="lazy"></div>
      <div class="seal" id="seal">
        <svg class="seal-ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="sealArc" d="M100 100m-82 0a82 82 0 1 1 164 0a82 82 0 1 1-164 0"/></defs><text><textPath href="#sealArc">RED SEAL CERTIFIED · LICENSED PLUMBER · MONCTON NB · </textPath></text></svg>
        <img src="assets/red-seal.webp" alt="Red Seal interprovincial standard certification" width="420" height="437" loading="lazy">
      </div>
    </div>
    <div class="rus-copy">
      <div class="k" data-reveal>${esc(c.russell.k)}</div>
      <h2 class="d sec-h" data-lines>${c.russell.h}</h2>
      ${c.russell.p.map(p => `<p data-reveal>${p}</p>`).join('')}
      <blockquote class="nick" data-reveal><span>“${esc(c.russell.quote)}”</span><cite>${G}${esc(c.russell.quoteBy)}</cite></blockquote>
      <dl class="facts" data-reveal>${c.russell.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>

<!-- ============ REAL WORK (horizontal pan-lock) ============ -->
<section class="hs blk" id="work" aria-label="Real jobs">
  <div class="hs-track" id="hsTrack">
    <div class="hs-intro"><div class="k">Real work</div><h2 class="d">${c.workH}</h2><p>${esc(c.workP)}</p><span class="hs-hint"><span class="h-d">Keep scrolling</span><span class="h-m">Swipe to see the work</span>${ARROW}</span></div>
    ${c.work.map((w, i) => `<figure class="hs-card"><div class="hs-img"><img src="assets/${w.img}" alt="${esc(w.alt)}" loading="lazy"></div><figcaption><span>${String(i + 1).padStart(2, '0')} · ${esc(w.k)}</span>${esc(w.t)}</figcaption></figure>`).join('\n    ')}
  </div>
</section>

<!-- ============ SERVICES ============ -->
<section class="serv blk" id="services">
  <div class="wrap">
    <div class="k" data-reveal>${esc(c.servK)}</div>
    <h2 class="d sec-h" data-lines>${c.servH}</h2>
    <div class="serv-cols">${c.services.map((s, i) => `<div class="serv-col" data-reveal><div class="serv-h"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.h)}</div><ul>${s.items.map(it => `<li>${esc(it)}</li>`).join('')}</ul></div>`).join('')}</div>
  </div>
</section>

<!-- ============ WHAT HAPPENS WHEN YOU CALL ============ -->
<section class="steps blk">
  <div class="wrap">
    <h2 class="d sec-h" data-lines>${c.stepsH}</h2>
    <div class="steps-row" id="steps">
      <div class="steps-pipe"><i id="stepsFill"></i></div>
      ${c.steps.map((s, i) => `<div class="step"><span class="node">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p></div>`).join('')}
    </div>
  </div>
</section>

<!-- ============ REVIEW CAROUSEL (25 real Google reviews) ============ -->
<section class="revs blk" id="reviews">
  <div class="wrap revs-head">
    <div>
      <div class="k" data-reveal>${esc(c.revK)}</div>
      <h2 class="d sec-h" data-lines>${c.revH}</h2>
    </div>
    <a class="score" href="${b.reviewsUrl}" target="_blank" rel="noopener" data-reveal>
      <span class="score-n">${b.rating}</span>
      <span class="score-r">${STARS}<span>${b.reviewCount} reviews on ${G} Google</span><span class="score-l">Read them all ${ARROW}</span></span>
    </a>
  </div>
  <div class="car" id="car" aria-roledescription="carousel" aria-label="Google reviews of Thomson Plumbing">
    <div class="car-track" id="carTrack">${c.reviews.map(r => rvCard(r, 'rv rv-p')).join('')}</div>
  </div>
  <p class="car-hint wrap">Drag to browse · ${c.reviews.length} of ${b.reviewCount} reviews shown, in the customers’ own words</p>
</section>

<!-- ============ CONTACT + MAP ============ -->
<section class="contact blk" id="contact">
  <div class="wrap contact-grid">
    <div class="contact-copy">
      <div class="k" data-reveal>${esc(c.mapK)}</div>
      <h2 class="d sec-h" data-lines>${c.mapH}</h2>
      <dl class="cinfo" data-reveal>
        <div><dt>Call or text</dt><dd><a href="${tel}">${esc(b.phone)}</a></dd></div>
        <div><dt>Email</dt><dd><a href="${mail}">${esc(b.email)}</a></dd></div>
        <div><dt>Address</dt><dd>${esc(b.street)}<br>${esc(b.city)}, ${esc(b.region)} ${esc(b.postal)}</dd></div>
        <div><dt>Office hours</dt><dd>${esc(b.hours)}</dd></div>
        <div><dt>Emergencies</dt><dd class="em-line"><span class="live"></span>${esc(b.emergency)}</dd></div>
        <div><dt>Serving</dt><dd>${b.areas.join(', ')} and surrounding areas</dd></div>
      </dl>
      <div class="contact-ctas" data-reveal>
        <a class="btn btn-red" href="${tel}" data-magnetic>${PHONE_I}<span>Call now</span></a>
        <a class="btn btn-ghost" href="${b.directionsUrl}" target="_blank" rel="noopener"><span>Get directions</span>${ARROW}</a>
      </div>
    </div>
    <div class="map" data-reveal>
      <iframe title="Map showing Thomson Plumbing at ${esc(b.street)}, ${esc(b.city)}" src="${b.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <div class="map-vig" aria-hidden="true"></div>
      <div class="map-tag"><span class="live"></span><b>${esc(b.name)}</b><span>${esc(b.street)}, ${esc(b.city)}</span></div>
    </div>
  </div>
</section>

<!-- ============ FINAL CLOSE ============ -->
<section class="final blk">
  <div class="wrap">
    <div class="k" data-reveal>${esc(c.final.k)}</div>
    <h2 class="d final-h" data-lines>${c.final.h}</h2>
    <p class="final-p" data-reveal>${esc(c.final.p)}</p>
    <a class="bigtel" href="${tel}" data-reveal data-hot>${esc(b.phone)}</a>
    <div class="final-ctas" data-reveal>
      <a class="btn btn-red" href="${tel}" data-magnetic>${PHONE_I}<span>Call now</span></a>
      <a class="btn btn-ghost" href="${sms}"><span>Text Russell</span>${ARROW}</a>
      <a class="btn btn-ghost" href="${mail}"><span>Email</span>${ARROW}</a>
    </div>
  </div>
</section>
</main>

<footer class="foot">
  <div class="fp" aria-hidden="true">${Array.from({ length: 26 }, () => '<i></i>').join('')}</div>
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <img src="assets/logo-rev.webp" alt="${esc(b.name)}" width="1400" height="443" loading="lazy">
      <p>${esc(c.footBlurb)}</p>
    </div>
    <div class="foot-col"><h4>Contact</h4><a href="${tel}">${esc(b.phone)}</a><a href="${mail}">${esc(b.email)}</a><span>${esc(b.street)}, ${esc(b.city)}, ${esc(b.region)} ${esc(b.postal)}</span></div>
    <div class="foot-col"><h4>Hours</h4><span>Mon to Fri, 8 a.m. to 4:30 p.m.</span><span>24/7 emergency line</span></div>
    <div class="foot-col"><h4>Follow</h4><a href="${b.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${b.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${b.reviewsUrl}" target="_blank" rel="noopener">Google reviews</a></div>
  </div>
  <div class="wrap foot-base"><span>© <span id="yr">2026</span> ${esc(b.name)}. All rights reserved.</span><span>Red Seal licensed plumbing · ${b.areas.join(' · ')}</span></div>
</footer>

<div class="mbar" id="mbar"><a class="mbar-call" href="${tel}">${PHONE_I}<span>Call now</span></a><a class="mbar-text" href="${sms}">Text us</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js?v=${v}"></script>
<script src="assets/site.js?v=${v}"></script>
</body></html>`;
};
