/* Brikito website: design + interactions. Built by tools/patch-redesign.py */
(function () {
// ---------------- helpers ----------------
const BACK = 'M25 3.5Q25 0 28.5 0L96.5 0Q100 0 100 3.5L100 71.5Q100 75 96.5 75L75 75L75 28.5Q75 25 71.5 25L25 25Z';
const FRONT = 'M0 28.5Q0 25 3.5 25L25 25L25 71.5Q25 75 28.5 75L75 75L75 96.5Q75 100 71.5 100L3.5 100Q0 100 0 96.5Z';
let gid = 0;
const U = r => r === 'home' ? '/' : r === 'journal' ? '/blog' : '/' + r;
const logo = (s = 24, mode = 'grad') => {
  if (mode === 'black') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${BACK} ${FRONT}" fill="#0B0B0F"/></svg>`;
  if (mode === 'white') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${BACK} ${FRONT}" fill="#fff"/></svg>`;
  const id = 'lg' + (++gid);
  return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7B2FE0"/><stop offset=".5" stop-color="#5462F0"/><stop offset="1" stop-color="#3A8EF6"/></linearGradient></defs><path d="${BACK} ${FRONT}" fill="url(#${id})"/></svg>`;
};
const IC = {
  chat: 'M4 5h16v11H8l-4 4z', ai: 'M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z',
  att: 'M8 11a4 4 0 1 0 8 0 4 4 0 0 0-8 0M4 21a8 8 0 0 1 16 0', draw: 'M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h5',
  dash: 'M4 20V10M10 20V4M16 20v-7M22 20H2', doc: 'M7 3h7l5 5v13H7zM14 3v5h5', meet: 'M3 6h12v12H3zM15 10l6-3v10l-6-3',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7', eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10', shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  flag: 'M5 21V4h11l-2 4 2 4H5', mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3',
  lang: 'M4 5h8M8 3v2M6 5c0 4 2 7 6 9M10 5c0 3-2 6-6 8M13 21l4-10 4 10M14.5 17h5', check: 'm5 12 5 5 9-10',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M21 21l-5-5', users: 'M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  truck: 'M2 6h12v10H2zM14 10h4l4 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4', hat: 'M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8V5h4v3',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l3 3', lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  rupee: 'M6 4h12M6 9h12M9 4c6 0 6 10 0 10H6l8 7', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
  cam: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8', agent: 'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 4.5A3 3 0 0 0 6 16a3 3 0 0 0 6 1V5a3 3 0 0 0-3-1M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 4.5 3 3 0 0 1-2 4.5 3 3 0 0 1-6 1', robot: 'M5 8h14v11H5zM12 4v4M9 12.5h.01M15 12.5h.01M9.5 16h5M2 12v3M22 12v3', monitor: 'M3 4h18v12H3zM8 20h8M12 16v4', mobile: 'M7 2h10v20H7zM11 18h2', send: 'M4 12l16-8-6 16-3-7z', bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
};
const ic = (n, s = 22, c = 'currentColor', w = 1.7) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const chev = '<span class="ch" aria-hidden="true">›</span>';
const go = (r, label, cls = 'btn btn-p') => `<a class="${cls}" href="${U(r)}">${label}</a>`;
const lk = (r, label) => `<a class="link" href="${U(r)}">${label} ${chev}</a>`;
const status = s => ({
  live: '<span class="chip"><span class="dot live"></span>Live on pilot sites</span>',
  dev: '<span class="chip"><span class="dot dev"></span>In development · early access</span>',
  pilot: '<span class="chip"><span class="dot pilot"></span>Pilots on request</span>',
  docs: '<span class="chip"><span class="dot"></span>DPR &amp; DLR available · full suite in pilot</span>',
  agents: '<span class="chip"><span class="dot dev"></span>New · early access</span>',
  future: '<span class="chip"><span class="dot"></span>Future · our long-term vision</span>',
})[s];
const head = (eyebrow, title, lead, cls = '') => `<div class="secthead ${cls} rv">${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h2 class="d2">${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const faq = items => `<div class="faq rv">${items.map(([q, a]) => `<details><summary>${q}</summary><div class="ans">${a}</div></details>`).join('')}</div>`;
const boxes = (items, cols = 'g3') => `<div class="${cols}">${items.map((it, i) => `<div class="box rv dl${i % 3}"><span class="ico">${ic(it[0])}</span><h3>${it[1]}</h3><p>${it[2]}</p>${it[3] ? `<div class="chips">${it[3].split('·').map(x => `<span>${x.trim()}</span>`).join('')}</div>` : ''}</div>`).join('')}</div>`;
const pfs = items => items.map(([p, pd, f]) => `<div class="pf rv"><div class="p"><small>The problem</small><h4>${p}</h4><p>${pd}</p></div><div class="f"><small>With Brikito</small><p style="color:#2B2B31">${f}</p></div></div>`).join('');
const steps = items => `<div class="steps">${items.map((s, i) => `<div class="step rv dl${i % 3}"><b>0${i + 1}</b><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div>`;
const cta = (title, lead, b1 = ['book-a-demo', 'Book a demo'], b2 = ['pricing', 'See pricing']) => `<section class="sec dark"><div class="wrap center"><div class="rv" style="display:flex;justify-content:center;margin-bottom:30px">${logo(56, 'grad')}</div><h2 class="d2 rv">${title}</h2><p class="lead rv">${lead}</p><div class="btns rv">${go(b1[0], b1[1])}${go(b2[0], b2[1], 'btn btn-s')}</div></div></section>`;
const explore = except => {
  const all = [['brik-agents', 'Brik Agents', 'AI that manages construction.', 'agent'], ['brikvision', 'Brik Vision', 'AI that observes construction.', 'eye'], ['brikito-app', 'Brikito App', 'The whole site, in your pocket.', 'mobile'], ['brik-ai', 'Brik AI', 'The AI assistant built for construction.', 'ai'], ['brikchat', 'BrikChat', 'Site chat that turns messages into work.', 'chat'], ['brikdocs', 'BrikDocs', 'DPR, BOQ, BBS and more in one tap.', 'doc']].filter(x => x[0] !== except).slice(0, 3);
  return `<section class="sec-sm alt"><div class="wrap">${head('Part of one app', 'Explore the rest of Brikito.')}<div class="g3">${all.map((p, i) => `<a class="box rv dl${i}" href="${U(p[0])}" style="display:block"><span class="ico">${ic(p[3])}</span><h3>${p[1]}</h3><p>${p[2]}</p><p style="margin-top:18px"><span class="link">Explore ${p[1]} ${chev}</span></p></a>`).join('')}</div></div></section>`;
};
const flow = (items) => `<div class="flow sm rv">${items.map((it, i) => `${i ? '<div class="fline"><i></i></div>' : ''}<div class="fnode ${it[3] || ''}"><span class="fi ${it[3] === 'ok' ? 'ok' : ''}">${it[0] === 'brik' ? logo(20, 'white') : ic(it[0], 20, it[3] === 'ok' ? '#fff' : 'currentColor', it[3] === 'ok' ? 2.4 : 1.7)}</span><b>${it[1]}</b><small>${it[2]}</small></div>`).join('').replace(/fnode ok/g, 'fnode')}</div>`;
// ---------------- device mockups ----------------
const phone = (title, sub, body, compose = 'Message Site Team…') => `<div class="phone"><div class="island"></div><div class="scr"><div class="sbar"><span>9:41</span><span>●●● ▮</span></div>
<div class="apphead"><span class="av">${logo(18, 'black')}</span><div><b>${title}</b><small>${sub}</small></div></div><div class="chat">${body}</div><div class="compose"><i>${compose}</i><b>${ic('mic', 16, '#fff', 2)}</b></div></div></div>`;
const m = (who, time, text, tag, me) => `<div class="msg ${me ? 'me' : ''}"><div class="who"><span>${who}</span><span>${time}</span></div>${text}${tag ? `<div><span class="tag ${tag[1]}">${tag[0]}</span></div>` : ''}</div>`;
const brik = html => `<div class="brikmsg"><span class="bav">${logo(13, 'white')}</span><div class="msg" style="max-width:88%">${html}</div></div>`;
const indentCard = `<div class="card-in"><div class="row"><b>Indent IND-2041</b><span class="tag t-en" style="margin:0">Awaiting PM</span></div><div class="row"><span>Material</span><b>OPC 53 cement</b></div><div class="row"><span>Quantity</span><b>50 bags</b></div><div class="row"><span>Location</span><b>Block B · slab</b></div><div class="row"><span>On hand</span><b>12 bags</b></div><div class="acts"><i>Reject</i><i>Edit</i><i class="pr">Approve</i></div></div>`;
const heroPhone = phone('Skyline Residency · Tower B', 'Site Team · 24 members',
  m('Rajesh · Engineer', '8:42', 'Slab L7 cast, 142 cum. Cubes taken.', ['UPDATE', 't-up']) +
  m('Suresh · Contractor', '9:18', 'Need 50 bags OPC 53 for Block B by Friday', ['TICKET', 't-tk']) +
  brik('<b>Indent drafted</b> from Suresh’s message. Stock runs out tomorrow.') + indentCard);


const laptop = (img, alt) => `<div class="laptop"><div class="lscr"><img src="/img/${img}.webp" alt="${alt}" loading="lazy"></div><div class="lbase"><i></i></div></div>`;
const STACK = [['ai', 'Brik AI', 'Your project agent'], ['chat', 'BrikChat', 'Site chat'], ['doc', 'BrikDocs', 'Reports in a tap'], ['eye', 'BrikVision', 'AI on site cameras'], ['mail', 'BrikMail', 'Project mailbox'], ['bolt', 'Brikbots', 'Coming later', 'future']];
const stack = () => `<div class="stack rv"><div class="stop">${STACK.map(p => `<div class="sapp ${p[3] || ''}"><span class="ico">${ic(p[0], 20)}</span><b>${p[1]}</b><small>${p[2]}</small></div>`).join('')}</div>
<div class="sbase"><span class="sb-l">${logo(30, 'grad')}<span><b>Brikito Console</b><small>The base platform · one login · every project</small></span></span><span class="sb-r">${['Projects', 'Teams & roles', 'Approvals', 'Records', 'Subcontractors', 'Client'].map(x => `<i>${x}</i>`).join('')}</span></div>
<div class="sground"><span>Your projects</span><span>Your team</span><span>Your subcontractors</span><span>Your clients</span></div></div>`;


// Pinned phone story (home): the phone stays put while the steps scroll past
const STEPS = [
  ['01 · 9:18 am', 'It starts with a voice note.', 'Suresh, the contractor, asks for cement in Tamil, straight from the slab. No forms, no training.'],
  ['02 · 9:18 am', 'Brik understands it.', 'Brik transcribes it, picks out the material, quantity and location, and checks stock: 12 bags on hand.'],
  ['03 · 9:19 am', 'The indent writes itself.', 'IND-2041 is drafted with everything filled in, and waits for the PM. Nothing is sent on its own.'],
  ['04 · 9:21 am', 'Approved in one tap.', 'Priya, the PM, approves from her phone. The PO to the supplier is drafted for her to check.'],
  ['05 · 9:21 am', 'Everyone sees it, live.', 'Stock, the dashboard and today’s report update by themselves. Nobody types it in again.'],
];
const voice = `<div class="msg"><div class="who"><span>Suresh · Contractor</span><span>9:18</span></div><div class="vn"><b>${ic('mic', 12, '#fff', 2.2)}</b><span class="wave">${'<i></i>'.repeat(18)}</span><small>0:21</small></div><div><span class="tag t-at">TAMIL VOICE NOTE</span></div></div>`;
const SCREENS = [
  m('Rajesh · Engineer', '8:42', 'Slab L7 cast, 142 cum. Cubes taken.', ['UPDATE', 't-up']) + voice,
  voice + `<div class="tr">“Need 50 bags OPC 53 for Block B by Friday”<small>Transcribed from Tamil</small></div>` + brik('<b>Got it.</b> 50 bags OPC 53 · Block B slab · by Fri. Only 12 bags on hand, about 14 used a day.'),
  brik('Indent drafted from Suresh’s message.') + indentCard,
  brik('Indent drafted from Suresh’s message.') + indentCard.replace('<span class="tag t-en" style="margin:0">Awaiting PM</span>', '<span class="tag t-up" style="margin:0">Approved</span>').replace('<div class="acts"><i>Reject</i><i>Edit</i><i class="pr">Approve</i></div>', '<div class="okline">✓ Approved by Priya (PM) · 9:21</div>') + brik('PO-2291 to UltraTech drafted. Waiting in Drafts for Priya to send.'),
  `<div class="dash"><div class="dh"><b>Tower B · today</b><small>Updated 9:21</small></div><div class="dc"><small>OPC 53 cement</small><b>12 → 62 bags</b><span class="up">50 arriving Friday</span></div><div class="dc"><small>Schedule</small><b>62% / 68%</b><span class="bad">9 days behind</span></div><div class="dc"><small>Today’s DPR</small><b>Indent IND-2041 approved</b><span>Added automatically</span></div></div>`,
];
const story = () => `<section class="story" data-story aria-label="How one voice note becomes an approved indent"><div class="wrap story-in">
<div class="story-steps">${STEPS.map((t, i) => `<div class="sstep${i ? '' : ' on'}" data-s="${i}"><small>${t[0]}</small><h3>${t[1]}</h3><p>${t[2]}</p></div>`).join('')}</div>
<div class="story-stage"><div class="phone story-phone"><div class="island"></div><div class="scr"><div class="sbar"><span>9:41</span><span>●●● ▮</span></div>
<div class="apphead"><span class="av">${logo(18, 'black')}</span><div><b>Skyline Residency · Tower B</b><small>Site Team · 24 members</small></div></div>
<div class="sscreens">${SCREENS.map((h, i) => `<div class="sscreen chat${i ? '' : ' on'}" data-s="${i}">${h}</div>`).join('')}</div>
<div class="compose"><i>Message Site Team…</i><b>${ic('mic', 16, '#fff', 2)}</b></div></div></div>
<div class="sdots" aria-hidden="true">${STEPS.map((t, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>
</div></section>`;

// Product pages: slim bar that stays under the menu (like Apple's product bars)
const pbar = (name, r) => `<div class="pbar"><div class="wrap"><b>${name}</b><span class="pb-r"><a class="pb-l" href="/pricing">Pricing</a><a class="btn btn-p btn-sm" href="/book-a-demo?utm_source=product-bar&amp;utm_medium=${r}">Book a demo</a></span></div></div>`;

// ---------------- homepage hero: site under construction (front view, full width) ----------------
const S3_QA = [
  ['Which drawing is the latest?', 'Rev C · on everyone’s phone'],
  ['Has the cement arrived?', '50 bags received at Gate 1'],
  ['Who is on site today?', '48 of 51 checked in'],
  ['Can we pour the top slab?', 'Approved by the PM'],
  ['Where is the steel for Block B?', 'Delivered · unloading at Gate 2'],
  ['Are we behind schedule?', '3 days behind · plan updated'],
  ['Who approved this change?', 'Ravi (PM) approved it'],
  ['How much sand is left?', '2 loads left · indent raised'],
  ['Has the client seen today’s progress?', 'Progress report sent to client'],
  ['When is the next concrete pour?', 'Thursday 7 AM · crew booked'],
  ['Is the contractor’s bill checked?', 'Matched with BOQ · approved'],
  ['Where is yesterday’s site photo?', 'Floor 5 thread · BrikChat'],
  ['Was the safety check done?', 'Done · all clear'],
  ['Who has the shuttering crew today?', 'Suresh · 12 workers'],
  ['How many cement bags this week?', '312 used · within BOQ'],
  ['Is the plumbing layout final?', 'L4 layout Rev 2 · latest'],
  ['Has the RMC truck left the plant?', 'On the way · ETA 25 min'],
  ['Did the cube test pass?', '28-day result · passed']
];
// workers: start x, two turn points, ground/floor y, walk time, delay, vest, helmet (inner scene coords, +300 when placed)
const S3_WK = [
  [170, 300, 230, 612, 15, 0, '#f28c28', '#ffffff'],
  [450, 585, 520, 264, 12, -3, '#f28c28', '#ffd23f'],
  [910, 1070, 990, 614, 16, -5, '#e9e046', '#ffd23f'],
  [440, 590, 500, 152, 14, -7, '#f28c28', '#ffffff'],
  [460, 740, 600, 616, 18, -6, '#e9e046', '#ffd23f'],
  [418, 506, 460, 376, 10, -2, '#f28c28', '#ffd23f'],
  [165, 310, 240, 488, 13, -4, '#e9e046', '#ffffff'],
  [640, 760, 700, 320, 11, -1, '#f28c28', '#ffd23f'],
  [708, 708, 708, 208, 30, 0, '#e9e046', '#ffffff']
];
const ic3 = {
  call: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/><path d="M16 3l5 5M21 3l-5 5"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13l6 6M15 13l-6 6"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>'
};
const S3_ROLE =['Site Engineer', 'Mason', 'Storekeeper', 'Supervisor', 'Helper', 'Scaffolder', 'Bar bender', 'Mason', 'Welder'];
function site3d() {
  const n = v => Math.round(v * 10) / 10;
  const P = (d, f, s, w, o) => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ''}${o != null && o !== 1 ? ` opacity="${o}"` : ''}/>`;
  const R = (x, y, w, h, f, s, sw, o) => P(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`, f, s, sw, o);
  const L = (pts, s, sw, o) => P('M' + pts.map(p => n(p[0]) + ' ' + n(p[1])).join('L'), 'none', s, sw || 1, o);
  const D = (d, f, s, sw, o) => P(d, f, s, sw, o);
  const out = [];
  const add = (dl, arr, cls) => out.push(`<g class="${cls || 'k3r'}" style="--dl:${dl}s">${arr.join('')}</g>`);
  const GY = 600, FH = 56, yk = k => GY - k * FH;
  const rebar = (x, top, len) => [L([[x - 3, top], [x - 3, top - len]], '#6e4a36', 1.3), L([[x + 3, top], [x + 3, top - len + 3]], '#6e4a36', 1.3), L([[x, top], [x, top - len - 2]], '#6e4a36', 1.3)];

  const city = [];
  [[-290, 80, 120], [-200, 60, 190], [-130, 90, 100], [0, 70, 110], [70, 60, 160], [135, 90, 90], [395, 40, 130], [700, 70, 150], [775, 50, 120], [1030, 80, 170], [1115, 85, 100], [1210, 70, 150], [1290, 90, 110], [1390, 70, 180]].forEach(b => {
    city.push(R(b[0], GY - b[2], b[1], b[2], '#dfe5ee'));
    for (let yy = GY - b[2] + 12; yy < GY - 16; yy += 16) for (let xx = b[0] + 8; xx < b[0] + b[1] - 10; xx += 14) city.push(R(xx, yy, 6, 7, '#d3dae5'));
  });
  add(0.1, city, 'k3f');

  // finished neighbours on the far sides
  const nb = [];
  [[-250, 150, 280], [1300, 140, 250]].forEach(b => {
    nb.push(R(b[0], GY - b[2], b[1], b[2], '#f1f3f6', '#d5d9e0', 1));
    for (let yy = GY - b[2] + 16; yy < GY - 20; yy += 28) for (let xx = b[0] + 12; xx < b[0] + b[1] - 20; xx += 26) nb.push(R(xx, yy, 16, 14, '#cbd8ea'));
  });
  add(0.3, nb, 'k3f');

  add(0.15, [R(-300, GY, 1800, 60, 'url(#k3ground)'), R(-300, GY, 1800, 60, 'url(#k3grav)'), R(-300, GY, 1800, 2, '#b29f7e'), R(404, GY, 392, 7, 'rgba(40,32,20,.16)'), R(134, GY, 206, 5, 'rgba(40,32,20,.14)'), R(866, GY, 238, 4, 'rgba(40,32,20,.12)'), R(8, GY, 114, 4, 'rgba(40,32,20,.14)'), R(-300, 640, 1800, 20, 'rgba(90,80,64,.10)')], 'k3f');

  const trees = [];
  [[-60, 600], [-30, 600], [1230, 600], [1262, 600]].forEach(t => { trees.push(R(t[0] - 2, t[1] - 22, 4, 22, '#8a6a4f')); trees.push(D(`M${t[0] - 14} ${t[1] - 26}a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z`, '#7fbf8e')); trees.push(D(`M${t[0] - 6} ${t[1] - 34}a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z`, '#9fd3ab')); });
  add(0.4, trees, 'k3f');

  const cr = [];
  cr.push(R(822, 78, 16, GY - 78, 'url(#k3crane)'), R(822, 78, 16, GY - 78, 'url(#k3lat)', '#b8801c', 1));
  cr.push(R(806, 588, 48, 12, '#a9aeb7'));
  cr.push(R(372, 78, 650, 10, 'url(#k3crane)'), R(372, 78, 650, 10, 'url(#k3latH)', '#b8801c', 0.8));
  cr.push(L([[830, 40], [372, 79]], '#b8801c', 1.4), L([[830, 40], [1022, 79]], '#b8801c', 1.4), L([[824, 78], [830, 40], [836, 78]], '#d99a24', 3));
  cr.push(R(960, 88, 50, 26, '#8e939c', '#767b84', 1), R(962, 100, 46, 1.2, '#767b84'));
  cr.push(R(838, 88, 26, 22, '#ffffff', '#aab0bb', 1), R(842, 92, 18, 9, '#9fc0e6'));
  add(2.3, cr, 'k3f');

  const lb = [];
  lb.push(R(144, yk(1) + 10, 182, FH - 10, 'url(#k3in)'));
  [[156, 229], [241, 314]].forEach(b => { lb.push(R(b[0], yk(1) + 10, b[1] - b[0], FH - 10, 'url(#k3brk)')); lb.push(R((b[0] + b[1]) / 2 - 15, yk(1) + 20, 30, 24, 'url(#k3hole)')); });
  lb.push(R(144, yk(2) + 10, 182, FH - 10, 'url(#k3in)'));
  lb.push(R(156, yk(2) + 30, 73, FH - 30, 'url(#k3brk)'));
  lb.push(R(140, yk(1), 190, 10, 'url(#k3slab)'), R(140, yk(1) + 10, 190, 4, 'rgba(20,24,33,.18)'));
  lb.push(R(140, yk(2), 190, 10, 'url(#k3slab)'), R(140, yk(2) + 10, 190, 4, 'rgba(20,24,33,.18)'));
  [150, 235, 320].forEach(x => { lb.push(R(x - 6, yk(2), 12, GY - yk(2), 'url(#k3col)')); lb.push(R(x - 6, yk(2) - 34, 12, 34, 'url(#k3col)')); lb.push(...rebar(x, yk(2) - 34, 18)); });
  lb.push(L([[342, GY], [322, yk(1) - 6]], '#8a6a4f', 2), L([[352, GY], [332, yk(1) - 6]], '#8a6a4f', 2));
  for (let i = 1; i < 7; i++) { const t = i / 7; lb.push(L([[342 - 20 * t, GY - (GY - yk(1) + 6) * t], [352 - 20 * t, GY - (GY - yk(1) + 6) * t]], '#8a6a4f', 1.6)); }
  add(0.5, lb);

  const rb = [];
  rb.push(R(872, 588, 226, 12, 'url(#k3slab)'));
  [890, 985, 1080].forEach((x, i) => {
    if (i < 2) { rb.push(R(x - 6, yk(1), 12, GY - 12 - yk(1), 'url(#k3col)')); rb.push(...rebar(x, yk(1), 20)); }
    else { rb.push(R(x - 9, yk(1) + 4, 18, GY - 12 - yk(1) - 4, '#c8945a', '#9c6c3a', 1)); rb.push(L([[x - 9, yk(1) + 20], [x + 9, yk(1) + 20]], '#9c6c3a', 1), L([[x - 9, yk(1) + 36], [x + 9, yk(1) + 36]], '#9c6c3a', 1)); rb.push(...rebar(x, yk(1) + 4, 22)); }
  });
  rb.push(R(896, yk(1) + 2, 84, 6, '#c8945a', '#9c6c3a', 1));
  [906, 930, 954, 974].forEach(x => rb.push(L([[x, yk(1) + 8], [x, 588]], '#9c6c3a', 1.4)));
  add(0.7, rb);

  const cx = [430, 515, 600, 685, 770];
  const bays = [[437, 508], [522, 593], [607, 678], [692, 763]];
  const fill = [['door', 'full', 'full', 'full'], ['full', 'full', 'full', 'full'], ['full', 'full', 'full', 'full'], ['full', 'full', 'full', 'full'], ['full', 'full', 'half', 'none'], ['half', 'none', 'none', 'none'], ['none', 'none', 'none', 'none']];
  for (let k = 0; k < 7; k++) {
    const st = [];
    const top = yk(k + 1) + 10, bot = yk(k), h = bot - top;
    st.push(R(424, top, 352, h, 'url(#k3in)'));
    if (fill[k].indexOf('none') >= 0 || fill[k].indexOf('half') >= 0) [472, 557, 642, 727].forEach(x => st.push(R(x - 4, top, 8, h, '#a3a9b3', null, 0, 0.55)));
    bays.forEach((b, i) => {
      const t = fill[k][i], w = b[1] - b[0], mid = (b[0] + b[1]) / 2;
      if (t === 'full' || t === 'door') {
        st.push(R(b[0], top, w, h, 'url(#k3brk)'));
        if (t === 'door') st.push(R(mid - 16, top + 10, 32, h - 10, 'url(#k3hole)'));
        else { st.push(R(mid - 18, top + 9, 36, 25, 'url(#k3hole)')); st.push(R(mid - 21, top + 5, 42, 4, '#c9ccd2')); }
      } else if (t === 'half') { st.push(R(b[0], top + h / 2, w, h / 2, 'url(#k3brk)')); st.push(R(b[0] + 6, top + h / 2 - 9, 24, 9, 'url(#k3brk)')); }
    });
    cx.forEach(x => st.push(R(x - 7, top, 14, h, 'url(#k3col)')));
    st.push(R(418, yk(k + 1), 364, 10, 'url(#k3slab)'), R(418, yk(k + 1) + 10, 364, 5, 'rgba(20,24,33,.16)'));
    add((0.8 + k * 0.22).toFixed(2), st);
  }
  const tp = [];
  const t7 = yk(8) + 10;
  tp.push(R(424, t7, 352, yk(7) - t7, 'rgba(160,166,176,.18)'));
  [430, 515, 600].forEach(x => tp.push(R(x - 7, t7, 14, yk(7) - t7, 'url(#k3col)')));
  [685, 770].forEach(x => { tp.push(R(x - 7, yk(7) - 26, 14, 26, 'url(#k3col)')); tp.push(...rebar(x, yk(7) - 26, 18)); });
  tp.push(R(418, yk(8), 196, 10, '#c8945a', '#9c6c3a', 1), R(418, yk(8) + 10, 196, 3, 'rgba(20,24,33,.18)'));
  for (let x = 446; x < 600; x += 22) tp.push(L([[x, yk(8) + 10], [x, yk(7)]], '#9c6c3a', 1.4));
  [430, 515, 600].forEach(x => tp.push(...rebar(x, yk(8), 10)));
  tp.push(L([[618, yk(8) + 2], [700, yk(8) + 2]], '#6e4a36', 1), L([[618, yk(8) + 6], [700, yk(8) + 6]], '#6e4a36', 1));
  add(2.4, tp);

  const sc = [];
  [408, 462, 516].forEach(x => sc.push(L([[x, GY], [x, yk(7) - 4]], '#7e8794', 2.2)));
  for (let k = 1; k <= 7; k++) { sc.push(L([[404, yk(k)], [520, yk(k)]], '#7e8794', 1.8)); sc.push(R(404, yk(k) - 4, 116, 4, '#a8743f', '#7f5427', 0.6)); }
  for (let k = 0; k < 7; k += 2) sc.push(L([[408, yk(k)], [462, yk(k + 1)]], '#7e8794', 1.2), L([[462, yk(k + 1)], [516, yk(k)]], '#7e8794', 1.2));
  add(2.8, sc, 'k3f');
  add(3.0, [R(600, yk(5) + 10, 182, yk(1) - yk(5) - 10, 'url(#k3net)', '#2e8f55', 0.8)], 'k3f');

  const m = [];
  m.push(R(12, 552, 106, 48, 'url(#k3cont)', '#33568c', 1), R(12, 552, 106, 5, '#2f5590'), R(28, 566, 26, 14, '#dfe8f7'), R(78, 566, 18, 34, '#2f5590'));
  for (let x = 16; x < 118; x += 6) m.push(L([[x, 558], [x, 598]], 'rgba(255,255,255,.10)', 1));
  m.push(D('M340 600Q362 566 378 562Q396 566 414 600Z', 'url(#k3sand)'));
  m.push(L([[548, 594], [574, 594], [582, 584]], '#4a4e5a', 2), D('M552 586h26l-4 9h-18Z', '#4f7cc4'), D('M556 600a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z', '#30343f'));
  for (let i = 0; i < 6; i++) m.push(L([[880, 596 - i * 1.4], [1060, 596 - i * 1.4]], i % 2 ? '#7e8590' : '#6a717c', 1.4));
  m.push(R(1100, 596, 40, 4, '#5b6070'), D('M1104 594L1112 566L1134 562L1142 586Z', '#e8862a', '#b8661a', 1), L([[1106, 584], [1138, 576]], '#b8661a', 1.2), D('M1107 600a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', '#30343f'), D('M1129 600a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', '#30343f'));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3 - (r % 2); c++) m.push(R(1150 + c * 14 + (r % 2) * 7, 592 - r * 8, 13, 8, '#ece5d4', '#cbbfa6', 0.8));
  add(1.6, m, 'k3f');

  const fig = (w, i) => `<div class="k3w" style="left:${w[0] + 300}px;top:${w[3]}px;--bx:${w[1] - w[0]}px;--cx:${w[2] - w[0]}px;--dur:${w[4]}s;animation-delay:${w[5]}s" data-w="${i}"><button type="button" class="k3hit" aria-label="${S3_ROLE[i]}: see their site question"></button><div class="k3wi" style="--dl:${(3.2 + i * 0.1).toFixed(1)}s"><svg class="k3fig" width="17" height="31" viewBox="0 0 14 26" aria-hidden="true"><ellipse cx="7" cy="25" rx="5.5" ry="1.2" fill="rgba(10,11,16,.22)"/><path d="M5.3 24.4L5.6 16.6M8.7 24.4L8.4 16.6" stroke="#30343f" stroke-width="2.2" stroke-linecap="round"/><path d="M3.2 10.6L2.4 15.6M10.8 10.6L11.6 15.6" stroke="#c68a60" stroke-width="1.5" stroke-linecap="round"/><rect x="3.3" y="9" width="7.4" height="8.4" rx="2" fill="${w[6]}"/><rect x="3.3" y="12.5" width="7.4" height="1.1" fill="#fff6d6"/><rect x="3.3" y="14.9" width="7.4" height="1" fill="#fff6d6"/><circle cx="7" cy="6.5" r="2.6" fill="#c68a60"/><path d="M4 6.1Q4 2.5 7 2.5Q10 2.5 10 6.1Z" fill="${w[7]}"/><path d="M3.3 6.1H10.7" stroke="${w[7]}" stroke-width="1.1" stroke-linecap="round"/></svg></div><div class="k3slot"></div></div>`;

  return `<div class="k3 k3-wait" data-site3d><noscript><style>.k3-wait .k3-box{visibility:visible!important}</style></noscript><div class="k3-box">
<svg class="k3-art" width="1800" height="660" viewBox="0 0 1800 660" role="img" aria-label="Front view of a construction site: a main building half built with scaffolding, safety net, formwork and rebar, smaller buildings at earlier stages on each side, a tower crane lifting steel, and site workers asking questions that Brikito answers">
<defs><linearGradient id="k3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9fd"/><stop offset=".5" stop-color="#e7eef9"/><stop offset="1" stop-color="#dce6f3"/></linearGradient><linearGradient id="k3duskG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd7ad"/><stop offset=".6" stop-color="#f6b48c"/><stop offset="1" stop-color="#e9a07f"/></linearGradient><linearGradient id="k3edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".3" stop-color="#fff"/></linearGradient><mask id="k3mask"><rect width="1800" height="660" fill="url(#k3edge)"/></mask><clipPath id="k3clip"><rect width="1800" height="660"/></clipPath><linearGradient id="k3col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2e4e8"/><stop offset=".55" stop-color="#cfd2d8"/><stop offset="1" stop-color="#b3b8c1"/></linearGradient><linearGradient id="k3slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6e8ec"/><stop offset="1" stop-color="#b9bec6"/></linearGradient><linearGradient id="k3in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d939e"/><stop offset=".35" stop-color="#b7bcc5"/><stop offset="1" stop-color="#c9cdd4"/></linearGradient><linearGradient id="k3hole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2d35"/><stop offset="1" stop-color="#4a4f5a"/></linearGradient><linearGradient id="k3ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6c7ab"/><stop offset="1" stop-color="#c2b08f"/></linearGradient><linearGradient id="k3sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3cb93"/><stop offset="1" stop-color="#c9a865"/></linearGradient><linearGradient id="k3crane" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7c955"/><stop offset="1" stop-color="#d99a24"/></linearGradient><linearGradient id="k3cont" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a86cc"/><stop offset="1" stop-color="#3c64a3"/></linearGradient><pattern id="k3brk" width="18" height="9" patternUnits="userSpaceOnUse"><rect width="18" height="9" fill="#b8603f"/><rect width="18" height="4.5" fill="#c06a48"/><path d="M0 .3H18M0 4.8H18M9 .3V4.8M0 4.8V9M18 4.8V9" stroke="#e2c6b4" stroke-width=".9"/></pattern><pattern id="k3net" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="rgba(38,142,78,.30)"/><path d="M0 0L6 6M6 0L0 6" stroke="rgba(30,120,64,.45)" stroke-width=".6"/></pattern><pattern id="k3grav" width="14" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".9" fill="rgba(110,90,60,.35)"/><circle cx="10" cy="7" r=".7" fill="rgba(110,90,60,.3)"/></pattern><pattern id="k3lat" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0L14 14M14 0L0 14" stroke="#b8801c" stroke-width="1.2"/></pattern><pattern id="k3latH" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L7 0L14 10" stroke="#b8801c" stroke-width="1.1" fill="none"/></pattern></defs>
<rect class="k3f" style="--dl:0s" width="1800" height="600" fill="url(#k3sky)" mask="url(#k3mask)"/>
<g class="k3f" style="--dl:.2s"><g class="k3cloud"><ellipse cx="250" cy="262" rx="72" ry="15" fill="#fff" opacity=".85"/><ellipse cx="290" cy="250" rx="40" ry="15" fill="#fff" opacity=".85"/><ellipse cx="1285" cy="226" rx="84" ry="15" fill="#fff" opacity=".85"/><ellipse cx="1325" cy="214" rx="44" ry="15" fill="#fff" opacity=".85"/><ellipse cx="940" cy="40" rx="60" ry="11" fill="#fff" opacity=".7"/><ellipse cx="1600" cy="150" rx="70" ry="13" fill="#fff" opacity=".8"/></g></g>
<rect class="k3dusk" width="1800" height="600" fill="url(#k3duskG)" mask="url(#k3mask)"/>
<g transform="translate(300 0)">${out.join('')}
<g class="k3f" style="--dl:2.3s"><g class="k3trol"><rect x="632" y="88" width="18" height="6" rx="1" fill="#4a4e5a"/><g class="k3sway"><path d="M641 94L641 128M641 128L612 140M641 128L670 140" stroke="#30343f" stroke-width="1.1" fill="none"/><path d="M638 128h6v5h-6Z" fill="#e8862a"/><rect x="604" y="140" width="74" height="9" fill="#8f96a3" stroke="#727884"/><rect x="604" y="140" width="74" height="3" fill="#aab0bb"/></g></g></g>
<g class="k3f" style="--dl:3.8s"><g class="k3spark"><circle cx="692" cy="188" r="7" fill="rgba(255,196,70,.35)"/><path d="M692 188l-8 -5M692 188l6 -8M692 188l9 2M692 188l-6 7M692 188l2 -10M692 188l-9 3" stroke="#ffcf4d" stroke-width="1.2" stroke-linecap="round"/></g><circle class="k3spark k3spk2" cx="692" cy="188" r="2.2" fill="#fff8d2"/></g>
</g>
<g clip-path="url(#k3clip)"><g class="k3truck"><g transform="translate(1860 0)"><path d="M2 620h78l6 26H2Z" fill="#e8862a" stroke="#b8661a"/><path d="M6 620Q42 604 76 620Z" fill="url(#k3sand)"/><path d="M14 626h56M14 634h58" stroke="#b8661a"/><rect x="-30" y="624" width="30" height="24" rx="3" fill="#f3f4f6" stroke="#aab0bb"/><rect x="-26" y="628" width="15" height="9" rx="1.5" fill="#9fc0e6"/><rect x="-34" y="645" width="122" height="5" fill="#30343f"/><circle cx="-16" cy="652" r="7" fill="#25282f"/><circle cx="-16" cy="652" r="2.6" fill="#9aa0ab"/><circle cx="40" cy="652" r="7" fill="#25282f"/><circle cx="40" cy="652" r="2.6" fill="#9aa0ab"/><circle cx="68" cy="652" r="7" fill="#25282f"/><circle cx="68" cy="652" r="2.6" fill="#9aa0ab"/></g></g></g>
</svg>
${S3_WK.map(fig).join('')}
<div class="k3ping" style="left:560px;top:228px;--pd:.2s"><span class="k3pi">${ic3.call}</span><span><b>3 missed calls</b><small>Site Engineer · urgent</small></span></div>
<div class="k3ping" style="left:1190px;top:300px;--pd:.9s"><span class="k3pi">${ic3.chat}</span><span><b>47 unread</b><small>Site WhatsApp group</small></span></div>
<div class="k3ping" style="left:1215px;top:470px;--pd:1.6s"><span class="k3pi">${ic3.file}</span><span><b>BOQ_final_v12.xlsx</b><small>Which one is latest?</small></span></div>
<div class="k3card"><img src="/img/brik-head-v2.webp" alt="" width="40" height="40"><span><b data-k3title>Brikito is on</b><small><span data-k3count>0</span> site questions answered today</small></span></div>
<div class="k3panel" aria-hidden="true"><div class="k3ph"><img src="/favicon.svg" alt="" width="26" height="26"><span><b>Brikito</b><small>Skyline Site · Site Team</small></span><em data-k3clock>8:00 AM</em></div><ul data-k3list></ul></div>
</div><button type="button" class="k3pause" aria-pressed="false" aria-label="Pause the site animation">${ic3.pause}<span>Pause</span></button></div><div class="k3m" aria-live="polite"><div class="k3m-slot"></div><p><span data-k3count>0</span> site questions answered today in Brikito</p></div>
<div class="k3cta"><button type="button" class="btn btn-s k3ask">Got a site question? Ask Brik <span aria-hidden="true">→</span></button><p class="k3proof">Live on 3 pilot projects: residential, metro and logistics. At <b>Gofar Group</b>, the day’s indents are approved in Brikito.</p></div>`;
}

// ---------------- pages ----------------
const P = {};

P.home = () => `
<section class="hero home-hero"><div class="aurora" aria-hidden="true"></div><div class="gridbg" aria-hidden="true"></div><div class="wrap"><div class="copy">
<div class="rv">${status('live')}</div>
<h1 class="d1 rv dl1 hero-h" data-rotate><span class="hr-in">AI construction management<br><span class="gt">software for site teams.</span></span></h1>
<p class="lead rv dl2">One app for chat, attendance, drawings, meetings, mail and a live dashboard, with Brik AI on every screen. Your crews keep working the way they do. Your office stays in control.</p>
<div class="btns rv dl3" style="justify-content:center">${go('book-a-demo', 'Book a demo')}${go('how-it-works', 'See how it works', 'btn btn-s')}</div></div>
${site3d()}
</div></section>

<section class="sec"><div class="wrap"><p class="eyebrow rv">The platform</p><p class="statement" data-statement>The operating system for your construction site. Every message becomes a record, an approval, a report and a live view. Nobody on site has to change how they work.</p>
</div></section>
${story()}

<section class="sec dark"><div class="wrap">
<div class="secthead rv"><p class="eyebrow">Pilot · 2026</p><h2 class="d2">One app in place of six.</h2><p class="lead">Running today on live residential, metro and logistics sites.</p></div>
<div class="stats">${[['6→1', 'WhatsApp, registers, drawings, email and spreadsheets in one app'], ['3', 'live projects, residential, metro and logistics, on one login'], ['92%', 'on-site attendance captured by selfie check-in'], ['9 days', 'of schedule slip surfaced live, on day one']].map((s, i) => `<div class="stat rv dl${i}"><b data-count="${s[0]}">${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
<div class="rv" style="margin-top:90px;display:flex;gap:22px;align-items:center;border-top:1px solid #2A2A30;padding-top:40px">
<span style="width:56px;height:56px;border-radius:50%;background:#1D1D22;display:flex;align-items:center;justify-content:center;font-family:var(--ui);font-weight:600;flex:none">SR</span>
<div><p style="font-family:var(--ui);font-size:clamp(20px,2.2vw,28px);letter-spacing:-.02em;line-height:1.3">At Gofar Group, the day’s indents are approved from the Brikito app.</p><p class="muted" style="margin-top:8px">SR Ilangovan · Director, Gofar Group</p></div></div>
</div></section>

<section class="sec dark" style="padding-top:0"><div class="wrap">
<div class="secthead rv"><p class="eyebrow">Our commitments</p><h2 class="d2">Four non-negotiables, written before the code.</h2></div>
<div class="vals">${VALS.map((v, i) => `<div class="val rv dl${i}"><small>${['i', 'ii', 'iii', 'iv'][i]}. ${v[0]}</small><h4>${v[1]}</h4><p>${v[2]}</p></div>`).join('')}</div></div></section>

<section class="sec alt consec"><div class="wrap">
<div class="secthead center rv"><p class="eyebrow grad">Brikito Console</p><h2 class="d2">One platform.<br>Every product on top.</h2><p class="lead">One login for every product, on the same projects, people and records.</p><div class="btns" style="justify-content:center">${go('console', 'Explore the Console')}${go('book-a-demo', 'Book a demo', 'btn btn-s')}</div></div>
<div class="zoom" style="margin-top:20px">${laptop('console-home', 'Brikito Console home screen for Skyline Residency Tower B on day 258')}</div>
<div style="margin-top:110px">${stack()}</div></div></section>
<section class="sec-sm"><div class="wrap"><div class="split">
<div class="mascot zoom"><span class="mglow" aria-hidden="true"></span><img src="/img/brik-o.webp" alt="Brik, the Brikito AI mascot, in his Brik hard hat"><span class="mshadow" aria-hidden="true"></span></div>
<div><p class="eyebrow rv grad">Meet Brik</p><h2 class="d2 rv">The AI that knows your whole project.</h2>
<p class="lead rv">It reads every message, answers from live project data and drafts the paperwork. You stay the checker.</p>
<ul class="list rv">
<li>${ic('chat')}<span><b>Reads everything.</b> Text, voice notes, photos and PDFs in 7 Indian languages.</span></li>
<li>${ic('search')}<span><b>Answers with sources.</b> Progress, stock, attendance and approvals, linked to the record.</span></li>
<li>${ic('shield')}<span><b>Drafts, never sends.</b> Indents, POs and replies wait for a person to approve.</span></li></ul>
<div class="btns rv">${go('brik-ai', 'Explore Brik AI', 'btn btn-s')}</div></div></div></div></section>

<section class="sec-sm"><div class="wrap">
${head('', 'Four products. One login.', 'Useful on their own. Better together.', 'center')}
<div class="tiles">
<a class="tile dk rv" href="/brik-ai">${status('live')}<h3>Brik AI</h3><p class="muted">The assistant built for construction sites. Ask in plain language, get answers from live project data.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="win" style="width:92%;max-width:440px;border-radius:18px 18px 0 0;background:#141417;border-color:#2A2A30"><div style="padding:18px;display:flex;flex-direction:column;gap:10px;font-size:13px">
<div class="msg me" style="align-self:flex-end;background:#2A2A30">What’s waiting for my approval on Tower B?</div>
<div class="msg" style="background:#1D1D22;color:#E5E5EA;max-width:100%"><b>3 items need you today.</b> The cement PO is urgent: 12 bags on hand, about 14 used a day.</div>
<div class="card-in" style="background:#1D1D22;border-color:#2A2A30;color:#fff"><div class="row"><b>PO-2291 · UltraTech</b><span>50 bags OPC 53</span></div><div class="acts"><i style="background:#2A2A30;color:#fff">Show other 2</i><i class="pr" style="background:#fff;color:#000">Approve PO</i></div></div></div></div></div></a>
<a class="tile rv dl1" href="/brikchat">${status('dev')}<h3>BrikChat</h3><p class="muted">Familiar like WhatsApp. Built for a construction site. Every message is tagged and routed.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div style="width:92%;max-width:420px;display:flex;flex-direction:column;gap:8px;padding-bottom:30px">
${m('Kumar · Safety', '11:02', 'Open edge at L6 stairwell, photo attached', ['TICKET → Priya (PM)', 't-tk'])}${m('Fatima · Architect', '11:20', 'Is Rev 2 of the L4 plumbing layout on site?', ['ENQUIRY · Rev 2 linked', 't-en'])}${m('Rajesh · Engineer', '12:05', 'L6 blockwork 70%', ['UPDATE → Dashboard', 't-up'])}</div></div></a>
<a class="tile rv" href="/brikvision">${status('pilot')}<h3>BrikVision</h3><p class="muted">AI on the CCTV you already have. Headcount, deliveries, PPE and progress, around the clock.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="cams" style="width:100%;margin-bottom:-2px">${realCam('cam-real-activity', 'CAM 01 · SITE ACTIVITY', 'AI CCTV view of active construction work and workers', 'CREW ACTIVE')}${realCam('cam-real-occupancy', 'CAM 03 · OCCUPANCY', 'AI CCTV counting construction workers on site', 'HEADCOUNT 16')}</div></div></a>
<a class="tile dk rv dl1" href="/brikdocs">${status('docs')}<h3>BrikDocs</h3><p class="muted">Every report your project needs, built from work the team already logged. One tap each.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;max-width:440px;padding-bottom:40px">${['DPR', 'DLR', 'BOQ', 'BBS', 'EST', 'SCH', 'FAB', 'GRN', 'STK'].map(c => `<span style="width:76px;height:76px;border-radius:18px;background:#1D1D22;border:1px solid #2A2A30;display:flex;align-items:center;justify-content:center;font-family:var(--ui);font-weight:600;letter-spacing:.06em">${c}</span>`).join('')}</div></div></a>
</div></div></section>

<section class="sec"><div class="wrap">
${head('What changes on site', 'The same day. Without the chasing.', 'Real moments from a working site. Swipe through them.')}
<div class="gal" data-gal><div class="cases gal-row" tabindex="0" aria-label="Moments from a working site">${[
  ['Chats', '<b>A spoken material request</b> becomes a structured indent, approved in one tap.'],
  ['Attendance', '<b>A gate selfie</b> gives live headcount and hours. No register, no month-end reconciliation.'],
  ['Documents', '<b>L4 plumbing Rev 2</b> is tagged as the latest, so crews stop building from superseded prints.'],
  ['Dashboard', '<b>A schedule slip</b> of 62% actual vs 68% planned, 9 days behind, is caught on day one.'],
  ['Brik AI', '<b>Three pending approvals</b>, an indent, overtime and a drawing sign-off, actioned inline.'],
  ['Meet', '<b>Minutes of the meeting</b> are drafted by Brik when the call ends, with owners and dates.'],
  ['Mail', '<b>Vendor replies and POs</b> are drafted from live data and wait in Drafts for approval.'],
  ['Safety', '<b>Missing edge protection at L7</b> and honeycombing at L6 are flagged straight from chat.'],
].map((c, i) => `<div class="case" style="background:var(--alt)"><small>${c[0]}</small><p>${c[1]}</p></div>`).join('')}</div><div class="paddles"><button type="button" data-gp="-1" aria-label="Previous">‹</button><button type="button" data-gp="1" aria-label="Next">›</button></div></div></div></section>

${cta('Put your next project on Brikito.', 'A 45-minute session. Your team set up on one live project, the same day.', ['book-a-demo', 'Book a demo'], ['how-it-works', 'See how it works'])}`;

const TABS = [
  ['Chats', 'Group chats, DMs and Brik in one inbox.', ['Auto-tagged messages: update, attendance, enquiry, ticket', 'Voice notes transcribed in 7 languages', 'Polls and project groups by block, trade or contractor'], () => phone('Tower B · Site Team', '142 messages today', m('Anil · Supervisor', '8:46', '▶ 0:21 Tamil voice note', ['ATTENDANCE · 48 present', 't-at']) + m('Rajesh', '8:42', 'Slab L7 cast, 142 cum', ['UPDATE', 't-up']) + m('Fatima', '11:20', 'Rev 2 for L4 plumbing?', ['ENQUIRY', 't-en']) + brik('Rev 2 is the latest. Linked in thread.'))],
  ['Brik AI', 'Ask in plain language. Approve in a tap.', ['Pending approvals with stock, cost and history', 'Drafted replies and POs, never auto-sent', 'Answers scoped to your role, across projects'], () => phone('Brik', 'Your project assistant', m('You', '18:02', 'Pending approvals?', null, true) + brik('<b>3 waiting:</b> cement indent (urgent), overtime for 6 masons, L4 drawing sign-off.') + `<div class="card-in"><div class="row"><b>PO-2291</b><span>UltraTech</span></div><div class="row"><span>50 bags OPC 53</span><b>Tower B</b></div><div class="acts"><i>Edit quantity</i><i class="pr">Approve</i></div></div>`, 'Ask Brik anything…')],
  ['Attendance', 'Selfie check-in at the gate.', ['Geofenced selfie check-in and check-out', 'Live headcount by team and contractor', 'Days, hours and on-site % for every worker'], () => phone('Attendance', 'Tower B · today', `<div class="card-in" style="text-align:center;padding:18px"><span class="muted" style="font-size:12px">On site now</span><div style="font-family:var(--ui);font-size:44px;font-weight:600;letter-spacing:-.03em">48<span style="color:var(--muted2)">/51</span></div><span class="tag t-up">92% ON-SITE THIS MONTH</span></div>` + ['Masons · 18', 'Carpenters · 12', 'Helpers · 15', 'Engineers · 3'].map(x => `<div class="card-in" style="display:flex;justify-content:space-between"><span>${x.split('·')[0]}</span><b>${x.split('·')[1]}</b></div>`).join(''))],
  ['Dashboard', 'Progress vs plan, live.', ['Days behind, open tickets and manpower trend', 'Material status and stock alerts', 'Safety and quality flags from chat'], () => `<div class="win" style="width:100%;max-width:560px"><div class="bar"><i></i><i></i><i></i><span>Admin Console · Skyline Tower B</span></div><div style="padding:22px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${[['Progress', '62%', 'plan 68%'], ['Behind', '9 days', 'L7 slab'], ['Manpower', '48', 'of 51']].map(k => `<div style="background:var(--alt);border-radius:14px;padding:14px"><span class="muted" style="font-size:12px">${k[0]}</span><div style="font-family:var(--ui);font-size:26px;font-weight:600;letter-spacing:-.02em">${k[1]}</div><span class="muted" style="font-size:12px">${k[2]}</span></div>`).join('')}<div style="grid-column:1/-1;background:var(--alt);border-radius:14px;padding:16px">${sCurve(true)}</div></div></div>`],
  ['Documents', 'The latest revision, always tagged.', ['Drawings, structural plans, BOQ, agreements, certificates', 'Every revision tracked, the latest tagged on site', 'Linked straight into chat threads'], () => `<div class="win" style="width:100%;max-width:560px"><div class="bar"><i></i><i></i><i></i><span>Documents · Tower B</span></div><div style="padding:14px 18px">${[['Rev 2', 'L4 plumbing layout', 'LATEST', 'p-ok'], ['Rev 1', 'L4 plumbing layout', 'SUPERSEDED', 'p-lg'], ['Rev 3', 'L4 slab reinforcement · BBS 12.4 t', 'LATEST', 'p-ok'], ['v1', 'Plumbing contract', 'AGREEMENT', 'p-lg']].map(r => `<div style="display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid var(--line);font-size:14px"><b style="font-family:var(--ui)">${r[0]}</b><span>${r[1]}</span><span class="pill ${r[3]}">${r[2]}</span></div>`).join('')}</div></div>`],
  ['Meet & Mail', 'Minutes and mail, drafted by Brik.', ['Video calls with AI minutes of meeting', 'A project mailbox, not personal inboxes', 'Vendor replies drafted from live data'], () => `<div class="win" style="width:100%;max-width:560px"><div class="bar"><i></i><i></i><i></i><span>Minutes · Weekly review · 18:30</span></div><div style="padding:22px;display:flex;flex-direction:column;gap:12px;font-size:14px"><b style="font-family:var(--ui);font-size:18px">Drafted by Brik when the call ended</b>${[['Pump backup for L7 pour', 'Rajesh', 'Thu'], ['Issue Rev 2 to plumbing crew', 'Fatima', 'Today'], ['Approve overtime for 6 masons', 'Priya', 'Today']].map(a => `<div style="display:flex;justify-content:space-between;background:var(--alt);border-radius:12px;padding:12px 14px"><span>${a[0]}</span><span class="muted">${a[1]} · ${a[2]}</span></div>`).join('')}<span class="muted">Sent to attendees after Priya approves.</span></div></div>`],
];
function tabPanel(i) {
  const t = TABS[i];
  return `<div class="tabpanel fadein"><div><h3 class="d3">${t[1]}</h3><ul>${t[2].map(x => `<li>${x}</li>`).join('')}</ul></div><div style="display:flex;justify-content:center">${t[3]()}</div></div>`;
}
const VALS = [['Authority', 'Your PM is the checker. Always.', 'Brik drafts. Nothing is sent, ordered or published until a person approves it.'], ['Grounding', 'Answers from your project. Nothing else.', 'Every figure comes from live project data, linked to its source.'], ['Adoption', 'Built for the site, not the office.', 'Made for site crews first, in the languages they speak.'], ['Privacy', 'Presence, not surveillance.', 'Selfie check-in confirms presence only. Role-based access per project. Data hosted in India and exportable on demand.']];
const roadmap = () => `<div class="road">${[['01', 'Brik Agents', 'Brik goes from answering to doing the work, with your approval', true], ['02', 'BrikChat', 'In development', false], ['03', 'BrikDocs', 'Next', false], ['04', 'Brik Vision', 'On the runway · pilots on request', false], ['05', 'Brik Robotics', 'The long-term vision', false]].map((r, i) => `<div class="rv dl${i}"><span class="pin ${r[3] ? 'on' : ''}">${r[0]}</span><h4>${r[1]}</h4><p class="muted">${r[2]}</p></div>`).join('')}</div>`;
function camTile(img, label, boxes, foot, red = []) {
  return `<div class="cam"><img src="/img/${img}.webp" alt="Simulated ${label.toLowerCase()} camera view" loading="lazy"><span class="lbl">${label}</span><span class="rec">REC</span>${boxes.map((b, i) => `<span class="bbox ${red.includes(i) ? 'r' : ''}" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%"><i>${b[4]}</i></span>`).join('')}<span class="foot">${foot}</span></div>`;
}
function sCurve(small) {
  return `<svg viewBox="0 0 520 ${small ? 150 : 260}" width="100%" role="img" aria-label="Planned, earned and spent curves; earned value trails the plan"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#0B0B0F" stop-opacity=".08"/><stop offset="1" stop-color="#0B0B0F" stop-opacity="0"/></linearGradient></defs>
${small ? '' : '<g stroke="#E5E5EA">' + [50, 100, 150, 200].map(y => `<line x1="0" x2="520" y1="${y}" y2="${y}"/>`).join('') + '</g>'}
<path d="M0 ${small ? 140 : 240} C 150 ${small ? 130 : 220}, 260 ${small ? 70 : 120}, 520 ${small ? 10 : 20}" fill="none" stroke="#0B0B0F" stroke-width="2.5"/>
<path d="M0 ${small ? 140 : 240} C 150 ${small ? 135 : 232}, 260 ${small ? 98 : 168}, 330 ${small ? 80 : 140}" fill="none" stroke="#5462F0" stroke-width="2.5"/>
<path d="M0 ${small ? 140 : 240} C 150 ${small ? 128 : 215}, 250 ${small ? 72 : 120}, 330 ${small ? 56 : 96}" fill="none" stroke="#C93A2E" stroke-width="2.5" stroke-dasharray="5 5"/>
<g font-family="Inter" font-size="${small ? 11 : 13}" font-weight="600"><text x="440" y="${small ? 24 : 36}" fill="#0B0B0F">Planned</text><text x="340" y="${small ? 92 : 156}" fill="#5462F0">Earned</text><text x="340" y="${small ? 54 : 92}" fill="#C93A2E">Spent</text></g></svg>`;
}

// ---------------- product pages ----------------
P['brik-ai'] = () => `
<section class="hero"><div class="wrap"><div class="split">
<div><div class="rv">${status('live')}</div><h1 class="d1 rv dl1" style="font-size:clamp(44px,6vw,80px)">The AI assistant built for construction sites.</h1>
<p class="lead rv dl2">Brik AI is the AI assistant built into Brikito’s construction management software. It reads every message, voice note and document, answers from live project data, and drafts replies, orders and reports. Nothing goes out until a person approves it.</p>
<div class="btns rv dl3">${go('book-a-demo', 'Book a demo')}<a class="btn btn-s" href="#ask" data-scroll="ask">See what you can ask</a></div>
<div class="rv" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:30px">${['7 Indian languages', 'Role-based answers', 'Drafts, never auto-sends'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div>
<div class="zoom" style="display:flex;justify-content:center">${phone('Brik', 'Tower B · online', m('You', '9:20', 'What’s waiting for my approval on Tower B?', null, true) + brik('<b>3 items need you today.</b> The cement PO is urgent: stock runs out tomorrow.') + `<div class="card-in"><div class="row"><b>PO-2291</b><span class="tag t-tk" style="margin:0">URGENT</span></div><div class="row"><span>50 bags OPC 53</span><b>UltraTech</b></div><div class="row"><span>From</span><b>Suresh · Site Team · 9:18</b></div><div class="row"><span>On hand</span><b>12 bags</b></div><div class="row"><span>Daily use</span><b>~14 bags</b></div><div class="acts"><i>Show other 2</i><i>Edit qty</i><i class="pr">Approve</i></div></div>`, 'Ask Brik anything…')}</div></div></div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap">${flow([['search','“What’s pending on Tower B?”','Priya · PM'],['brik','Brik checks the project','chats · stock · approvals','brikn'],['link','Answer with sources','3 items · cement urgent'],['check','Approved in one tap','PO-2291 · UltraTech','ok']])}</div></section>
<section class="sec"><div class="wrap">${head('Why construction needs its own AI', 'Your project already has the answers. They’re just buried.', 'The information lives across chats, voice notes, photos and calls. Finding it, structuring it and acting on it is where the day goes.')}
${pfs([['The answer is buried in 40 group chats.', '“Did the L4 plumbing drawing reach site?” Someone scrolls for twenty minutes.', 'Brik searches every chat, drawing and record, and links you to the source.'], ['The office retypes site messages.', 'Updates arrive as chat. Someone copies them into Excel at night.', 'Brik tags the intent and turns the message into an indent, attendance count or progress update.'], ['Approvals stall on one phone.', 'The PM is on another site. The cement order waits.', 'Brik surfaces pending items with stock, cost and history, and drafts the PO for one-tap approval.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('What Brik AI does', 'One assistant. Every screen of the project.', 'Brik runs through chat, attendance, documents and the dashboard.', 'center')}
${boxes([['search', 'Answers in plain language', 'Progress, cement stock, attendance, delays and pending approvals, with the source cited.', 'ASK · SEARCH · CITE'], ['chat', 'Reads every site message', 'Text, voice notes, photos and PDFs, tagged as update, attendance, enquiry or ticket. Figures extracted and linked.', 'TAG · EXTRACT · LINK'], ['doc', 'Drafts the paperwork', 'Replies, material indents, POs and client updates, routed to the right person for approval.', 'DRAFT · ROUTE · APPROVE'], ['clock', 'Summarises the day', 'Progress summaries for the PM, the owner or the client.', 'DAILY · WEEKLY · CLIENT'], ['flag', 'Flags what needs attention', 'Low stock, slipping activities, open tickets and safety observations.', 'STOCK · DELAYS · SAFETY'], ['lang', 'Speaks your site’s language', 'English, Hindi, Marathi, Tamil, Telugu, Kannada and Bengali, typed or spoken.', 'EN · HI · MR · TA · TE · KN · BN']])}</div></section>
<section class="sec" id="ask"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Ask</p><h2 class="d2 rv">Ask the project anything.</h2><p class="lead rv">The questions you used to phone the site about, answered in seconds. Each person sees only what their role allows.</p>
<div class="rv" style="display:flex;flex-direction:column;gap:10px;margin-top:30px">${['How much cement did we use this week?', 'Which activities are behind plan?', 'Is Rev 2 of the L4 layout on site?', 'My attendance last month'].map(q => `<span style="display:inline-flex;align-self:flex-start;padding:12px 18px;border-radius:999px;background:var(--alt);font-size:16px">“${q}”</span>`).join('')}</div></div>
<div class="zoom" style="display:flex;justify-content:center">${phone('Brik', 'Tower B this week', m('You', '18:02', 'How did Tower B do this week?', null, true) + brik('<b>Mostly on plan, two slips:</b><br>• L7 slab 2 days behind (pump breakdown Tue)<br>• L5 blockwork on plan<br>• L3 plumbing 1 day behind, waiting for Rev 2') + m('You', '18:03', 'Draft a client update', null, true) + brik('Drafted. Sent to <b>Priya (PM)</b> for review.'), 'Ask a follow-up…')}</div></div></div></section>
<section class="sec alt"><div class="wrap"><div class="split">
<div class="zoom"><div class="win"><div class="bar"><i></i><i></i><i></i><span>Drafts · Skyline Tower B</span></div><div style="padding:20px;display:flex;flex-direction:column;gap:10px;font-size:14px">
<div style="display:flex;gap:10px"><span class="chip">4 drafts today</span><span class="chip"><span class="dot"></span>0 sent without approval</span></div>
${[['IND-2041', 'Indent · 50 bags OPC 53', 'Priya (PM)'], ['PO-2291', 'Purchase order · UltraTech', 'Priya (PM)'], ['Reply', 'Fatima’s L4 plumbing enquiry', 'Rajesh'], ['Summary', 'Daily progress for the owner', 'Priya (PM)']].map(d => `<div style="display:grid;grid-template-columns:90px 1fr auto;gap:12px;align-items:center;padding:12px 14px;border-radius:12px;background:var(--alt)"><b style="font-family:var(--ui)">${d[0]}</b><span>${d[1]}</span><span class="muted">→ ${d[2]}</span></div>`).join('')}</div></div></div>
<div><p class="eyebrow rv">Draft</p><h2 class="d2 rv">Brik drafts. You decide.</h2><p class="lead rv">“Need 50 bags OPC” becomes a structured indent. Brik checks stock and the usual vendor, and drafts the PO.</p>
<ul class="list rv"><li>${ic('doc')}<span><b>Drafts</b> replies, indents, POs, client updates and summaries.</span></li><li>${ic('send')}<span><b>Routes</b> to the PM, purchase, QS or owner, by your approval rules.</span></li><li>${ic('link')}<span><b>Shows</b> the source message, stock, cost and history.</span></li><li>${ic('lock')}<span><b>Never</b> sends, orders or publishes without confirmation.</span></li></ul></div></div></div></section>
<section class="sec"><div class="wrap">${head('How it works', 'Four steps. One live project on day one.', '')}${steps([['Set up your project', 'Add the team, roles and approval rules. We help you get one live project running on day one.'], ['The site keeps talking', 'Updates, photos and voice notes go into BrikChat, as they do today.'], ['Brik structures it', 'Messages are tagged, figures extracted, and data flows to the dashboard.'], ['Ask, review, approve', 'One-tap approvals, each linked to its source.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('Built for every role', 'Everyone gets their own answers.', '')}
${boxes([['users', 'Project manager', 'Pending approvals, slipping activities and low stock in one answer.'], ['mic', 'Site engineer', 'Report by voice. Brik creates the progress update and the indent.'], ['eye', 'Owner & developer', 'Project status without phone calls, with numbers.'], ['box', 'Purchase & QS', 'Indents with quantities, grades and locations, checked against stock and drafted as POs.']], 'g4')}</div></section>
<section class="sec"><div class="wrap">${head('AI you can sign off on', 'Brik flags. A person decides.', '', 'center')}${boxes([['shield', 'Human approval on every action', 'Nothing leaves Brikito without a person confirming it.'], ['lock', 'Answers scoped by role', 'People only see what their role on that project permits.'], ['link', 'A source behind every answer', 'Each answer links to the message, document or record it came from.']])}</div></section>
<section class="sec alt"><div class="wrap narrow">${head('', 'Brik AI, answered.', '')}${faq([['What is an AI assistant for construction?', 'Software that reads what your project produces, such as chats, voice notes, drawings and records, answers plain-language questions about it, and drafts replies, POs and reports.'], ['How is Brik AI different from ChatGPT?', 'Brik answers from your live Brikito project data (chats, attendance, stock, drawings and approvals), not general knowledge, and every answer links to its source.'], ['Does it send messages or place orders on its own?', 'No. A person always confirms before anything is sent, ordered or published.'], ['Which languages does it understand?', 'English, Hindi, Marathi, Tamil, Telugu, Kannada and Bengali, typed or spoken.'], ['Can it show data people shouldn’t see?', 'No. Answers are scoped by role and by project.'], ['Which plans include Brik AI?', 'Brik AI is in every plan. Standard includes the core assistant; Professional and Enterprise include the full assistant. <a class="link" href="/pricing">See pricing</a>']])}</div></section>
${explore('brik-ai')}${cta('Give your site team an AI that gets construction.', 'A 45-minute demo. We set your team up on one live project and show what Brik can answer that same day.')}`;

P.brikchat = () => `
<section class="hero"><div class="wrap"><div class="split">
<div><div class="rv">${status('dev')}</div><h1 class="d1 rv dl1" style="font-size:clamp(44px,6vw,80px)">The site chat that turns messages into work.</h1>
<p class="lead rv dl2">One project chat in place of scattered WhatsApp groups. Brik reads messages, voice notes, photos and PDFs, tags each one, and routes it to the dashboard or to the PM for approval.</p>
<div class="btns rv dl3">${go('book-a-demo', 'Get early access')}<a class="btn btn-s" href="#vs" data-scroll="vs">BrikChat vs WhatsApp</a></div>
<div class="rv" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:30px">${['Groups · DMs · Voice notes', 'Auto-tagged messages', '7 Indian languages'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div>
<div class="zoom" style="display:flex;justify-content:center">${phone('Skyline Tower B', 'Site Team · 6 of 142 messages', m('Rajesh · Engineer', '8:42', 'Slab L7 cast, 142 cum. Cubes taken.', ['UPDATE', 't-up']) + m('Anil · Supervisor', '8:46', '▶ 0:21 · 48 present, 3 absent', ['ATTENDANCE', 't-at']) + m('Fatima · Architect', '11:20', 'L4 plumbing layout? Rev 2 linked', ['ENQUIRY', 't-en']) + m('Kumar · Safety', '11:02', '📷 Open edge, L6 stairwell', ['TICKET → Priya', 't-tk']) + m('Suresh · Contractor', '9:18', '50 bags OPC 53, Block B', ['TICKET · IND-2041', 't-tk']) + brik('Indent routed to <b>Priya (PM)</b>. 3 approvals waiting.'))}</div></div></div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap">${flow([['chat','142 messages today','Tower B · Site Team'],['brik','Brik tags each one','update · attendance · enquiry · ticket','brikn'],['dash','Routed automatically','dashboard · PM · documents'],['check','0 retyped','by the office','ok']])}</div></section>
<section class="sec"><div class="wrap">${head('The problem', 'Your site already runs on chat. The chat just doesn’t run anything.', 'Teams use WhatsApp because it’s fast. But a message isn’t a record, a voice note isn’t an indent, and a group thread isn’t an approval.')}
${pfs([['Decisions buried in group threads.', 'Quantities, drawing revisions and go-aheads get lost in the scroll.', 'Every message is tagged and searchable. Actionable items are pulled out and linked.'], ['Voice notes nobody can search.', 'The office listens to them one by one.', 'Voice notes are transcribed, tagged and turned into updates or indents.'], ['Project history on personal phones.', 'When people leave, the context leaves with them.', 'Groups belong to the project. New members see history according to their role.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('What BrikChat does', 'Familiar like WhatsApp. Built for a construction site.', '', 'center')}
${boxes([['chat', 'Project groups & DMs', 'Groups by project, block, trade or contractor, plus private DMs and a private chat with Brik.', 'GROUPS · DMs · BRIK AI'], ['flag', 'Every message auto-tagged', 'Update, attendance, enquiry or ticket, without anyone filling a form.', 'UPDATE · ATTENDANCE · ENQUIRY · TICKET'], ['mic', 'Voice notes, transcribed', 'English, Hindi, Marathi, Tamil, Telugu, Kannada and Bengali.', 'SPEAK · TRANSCRIBE · STRUCTURE'], ['box', 'Material indents from chat', '“Need 50 bags OPC 53 for Block B” becomes an indent with quantity, grade and location.', 'INDENT · APPROVAL · PO'], ['dash', 'Progress to the dashboard', 'Updates, attendance counts and flags flow into the live dashboard.', 'PROGRESS · MANPOWER · FLAGS'], ['draw', 'Drawings, linked in context', '“Has Rev 2 reached site?” returns the latest tagged revision, in the thread.', 'LATEST REVISION · IN THREAD']])}</div></section>
<section class="sec"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Inside project chats</p><h2 class="d2 rv">142 messages in. Zero retyped.</h2><p class="lead rv">Brik captures voice, photos, video, PDFs and drawings, tags them, and turns them into indents, approvals, progress and flags.</p></div>
<div class="zoom"><div class="win"><div class="bar"><i></i><i></i><i></i><span>Tagged today · Skyline Tower B</span></div><div style="padding:24px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${[['31', 'Updates', 't-up'], ['6', 'Attendance', 't-at'], ['9', 'Enquiries', 't-en'], ['4', 'Tickets', 't-tk'], ['92', 'Chit-chat ignored', ''], ['0', 'Retyped by the office', '']].map(k => `<div style="background:var(--alt);border-radius:14px;padding:16px"><div style="font-family:var(--ui);font-size:34px;font-weight:600;letter-spacing:-.03em">${k[0]}</div><span class="muted" style="font-size:13px">${k[1]}</span></div>`).join('')}</div></div></div></div></div></section>
<section class="sec alt" id="vs"><div class="wrap narrow">${head('BrikChat vs WhatsApp', 'Keep the speed of WhatsApp. Lose the chaos.', '', 'center')}
<div class="vs rv"><div class="h"></div><div class="h">WhatsApp groups</div><div class="h">BrikChat</div>${[['Material requests', 'Retyped by hand', 'Structured indent, routed for approval'], ['Voice notes', 'Listened to one by one', 'Transcribed in 7 languages and tagged'], ['Attendance & progress', 'Copied into Excel', 'Flows to the live dashboard'], ['Drawings', 'Old revisions re-forwarded', 'Latest revision linked in thread'], ['Access', 'Everyone sees everything', 'Role-based, per project'], ['When someone leaves', 'History leaves on their phone', 'History stays with the project'], ['Answers', 'Scroll up and hope', 'Ask Brik, get the source']].map(r => `<div class="k">${r[0]}</div><div class="muted">${r[1]}</div><div class="b">${r[2]}</div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head('How it works', 'From voice note to approved indent. Before lunch.', '')}${steps([['Someone posts', 'A contractor sends a Tamil voice note: 50 bags of OPC 53 for Block B, tomorrow.'], ['Brik reads it', 'Transcribes it, tags it as a ticket, and pulls out quantity, grade and location.'], ['Brik structures it', 'Raises the indent, checks stock, and drafts a PO to the usual vendor.'], ['The PM approves', 'Priya approves in one tap from the source message. The site gets confirmation in chat.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('Who it’s for', 'Everyone on the project, in one chat.', '')}${boxes([['hat', 'Site engineer & supervisor', 'Report the way you already talk. No forms, no end-of-day Excel.'], ['users', 'Project manager', 'See the day structured, with approvals in one place.'], ['truck', 'Contractors & vendors', 'Get answers on indents, approvals and drawings without chasing.'], ['eye', 'Developer & owner', 'A searchable record of every decision, kept with the project.']], 'g4')}</div></section>
<section class="sec"><div class="wrap narrow">${head('', 'BrikChat, answered.', '')}${faq([['Is BrikChat a WhatsApp alternative for construction teams?', 'Yes. It feels familiar, but the chat belongs to the project, and Brik turns messages into structured work.'], ['Why isn’t WhatsApp enough?', 'It scatters decisions, voice notes can’t be searched, nothing becomes a record, and history stays on personal phones.'], ['Does the site team need training?', 'Very little. If they can send a WhatsApp message or a voice note, they can use BrikChat.'], ['Can teams send voice notes in regional languages?', 'Yes, in all seven supported languages, with transcription and tagging.'], ['Does Brik reply or order automatically?', 'No. Brik drafts replies, indents and orders. A person approves before anything is sent.'], ['Is it available now?', 'BrikChat is in active development and is first on the roadmap. Book a demo to join early access.']])}</div></section>
${explore('brikchat')}${cta('Move your site chat onto Brikito.', 'A 45-minute session. Your team on one live project, with messages turning into work the same day.', ['book-a-demo', 'Book a demo'], ['how-it-works', 'How it works'])}`;

const realCam = (img, label, alt, foot) => `<div class="cam real"><img src="/img/${img}.webp" alt="${alt}" loading="lazy"><span class="lbl">${label}</span><span class="rec">REC</span><span class="foot">${foot}</span></div>`;
const camGrid = () => `<div class="cams">${realCam('cam-real-activity', 'CAM 01 · SITE ACTIVITY', 'AI CCTV view of active construction work and workers', 'CREW ACTIVE')}${realCam('cam-real-zone', 'CAM 02 · WORK ZONE', 'AI CCTV view of a formwork work zone', 'FORMWORK ACTIVE')}${realCam('cam-real-occupancy', 'CAM 03 · OCCUPANCY', 'AI CCTV counting construction workers on site', 'HEADCOUNT 16')}${realCam('cam-real-ppe', 'CAM 04 · SAFETY / PPE', 'AI CCTV detecting workers and safety helmets', 'HELMET DETECTION')}</div>`;
const camGridOld = () => `<div class="cams">${camTile('cam-gate', 'CAM 01 · SITE ACTIVITY', [[13, 37, 6, 13, 'person .97'], [48, 62, 6, 14, 'person .95'], [74, 56, 6, 13, 'person .94']], 'CREW ACTIVE')}${camTile('cam-zone', 'CAM 02 · WORK ZONE', [[55, 20, 33, 75, 'formwork active']], 'ZONE B · ACTIVE')}${camTile('cam-crew', 'CAM 03 · OCCUPANCY', [[18, 36, 7, 17, 'person'], [46, 26, 7, 20, 'person'], [37, 53, 9, 18, 'person'], [70, 41, 8, 17, 'person']], 'HEADCOUNT 16')}${camTile('cam-ppe', 'CAM 04 · SAFETY / PPE', [[44, 12, 10, 24, 'no helmet']], '1 FLAG · ZONE B', [0])}</div>`;
P.brikvision = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy">
<div class="rv">${status('pilot')}</div><h1 class="d1 rv dl1">See your site<br>without standing on it.</h1>
<p class="lead rv dl2">BrikVision adds AI to the CCTV you already have. It counts people, logs deliveries, checks helmets and vests, and tracks progress around the clock, on your phone.</p>
<div class="btns rv dl3" style="justify-content:center">${go('book-a-demo', 'Request a pilot')}<a class="btn btn-s" href="#watch" data-scroll="watch">What it watches</a></div></div>
<div class="zoom" style="max-width:1000px;margin:70px auto 0"><div class="win" style="background:#0B0B0F;border-color:#1D1D22"><div class="bar" style="background:#141417;border-color:#1D1D22"><i style="background:#2A2A30"></i><i style="background:#2A2A30"></i><i style="background:#2A2A30"></i><span style="color:#8E8E95">Skyline Tower B · 4 cameras · 14:32 · Simulated views</span></div>
<div style="padding:12px">${camGrid()}<div class="feed" style="margin-top:10px">${[['14:31', 'Headcount 16 matches attendance', 'OK', 'p-ok'], ['14:18', '1 worker without a helmet · Zone B', 'FLAGGED', 'p-fl'], ['13:52', 'Truck in at gate · steel delivery logged', 'LOGGED', 'p-lg']].map(e => `<div style="background:#141417;color:#E5E5EA"><time>${e[0]}</time><span>${e[1]}</span><span class="pill ${e[3]}">${e[2]}</span></div>`).join('')}</div></div></div></div></div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap">${flow([['cam','Your existing CCTV','4 cameras · Tower B'],['brik','Brik watches 24/7','people · PPE · deliveries','brikn'],['flag','Alert with the frame','CAM 04 · 14:18 · Zone B'],['check','A person decides','Kumar · Safety','ok']])}</div></section>
<section class="sec"><div class="wrap">${head('Why cameras aren’t enough', 'Your site has cameras. Nobody has time to watch them.', 'Sites record all day. The footage only gets opened after something goes wrong.')}
${pfs([['Site visits just to check.', 'Managers drive across the city to confirm crews and slab work.', 'Live headcount, active zones and progress for every site, in one view.'], ['Hours of footage, zero answers.', 'Disputes and incidents mean scrubbing video.', 'Every delivery, entry and safety event is logged with camera, time and frame.'], ['Headcounts that don’t add up.', 'The register says 48. The contractor bills for 52.', 'Camera headcount by the hour sits beside attendance.']])}</div></section>
<section class="sec alt" id="watch"><div class="wrap">${head('What it watches', 'Six things BrikVision watches for you.', 'On every camera, every hour. Numbers, logs and alerts go to BrikChat and the project dashboard.', 'center')}
${boxes([['users', 'Live headcount', 'Counts per site and zone, hour by hour, compared with attendance and contractor bills.', 'LABOUR · BY ZONE · BY HOUR'], ['truck', 'Deliveries & material movement', 'Logs gate entries and exits, reads delivery notes and checks receipts against POs.', 'GATE · DELIVERY NOTES · GRN'], ['shield', 'PPE & safety checks', 'Detects missing helmets and vests and people in restricted zones. The frame goes to the safety lead.', 'HELMET · VEST · ZONES'], ['dash', 'Progress monitoring', 'Shows which zones are active and how visible work is moving.', 'ACTIVE ZONES · PROGRESS'], ['cam', 'Photo quality checks', 'Checks site photos posted in chat for quality and PPE issues.', 'PHOTOS · QUALITY · PPE'], ['layers', 'Every site, one screen', 'A multi-site view on your phone, with searchable events.', 'MULTI-SITE · 24/7 · SEARCH']])}</div></section>
<section class="sec"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Answers, not footage</p><h2 class="d2 rv">Ask how many are on site. Get a number.</h2><p class="lead rv">Alerts arrive in BrikChat with the frame attached. Questions get answers with proof.</p></div>
<div class="zoom" style="display:flex;justify-content:center">${phone('Brik', 'Tower B', m('You', '14:33', 'How many on site right now?', null, true) + brik('<b>49 on camera</b> across 4 zones. 48 checked in. Steel delivery logged at the gate at 13:52.') + `<div class="card-in"><div class="row"><b>Safety · CAM 04 · 14:18</b><span class="tag t-tk" style="margin:0">FLAG</span></div><p style="margin:6px 0;font-size:12px">1 worker without a helmet in Zone B. Sent to Kumar (Safety) with the frame.</p><div class="cam" style="border-radius:10px"><img src="/img/cam-ppe.webp" alt="Frame from camera 4"><span class="bbox r" style="left:44%;top:12%;width:10%;height:24%"><i>no helmet</i></span></div></div>`, 'Ask about your site…')}</div></div></div></section>
<section class="sec alt"><div class="wrap">${head('How it works', 'Your cameras. Brik’s eyes.', '')}${steps([['Connect your CCTV', 'Our team connects your existing cameras and checks coverage of the gate, work zones and stores.'], ['Mark your zones', 'Define work zones, restricted areas and the gate, and choose who gets which alert.'], ['Brik watches 24/7', 'Every feed is analysed continuously for people, PPE, deliveries and activity.'], ['You get answers', 'Counts, logs and alerts reach BrikChat and the dashboard, each with proof frames.']])}</div></section>
<section class="sec"><div class="wrap">${head('Who it’s for', 'Oversight for every site. Without the drive.', '')}${boxes([['eye', 'Developer & owner', 'Check every site from one screen: active, staffed and safe.'], ['users', 'Project manager', 'Fewer trips, faster decisions. Confirm progress and deliveries remotely.'], ['shield', 'Safety officer', 'See the gap while it’s happening. Alerts arrive with the frame.'], ['box', 'Stores & purchase', 'Every delivery on record. Gate logs and delivery notes settle disputes.']], 'g4')}</div></section>
<section class="sec dark"><div class="wrap">${head('Responsible site AI', 'Brik flags. A person decides.', '')}<div class="vals" style="grid-template-columns:repeat(3,1fr)">${[['Evidence', 'Proof with every alert.', 'Each count, log and flag carries the camera, time and frame.'], ['Review', 'Reviewed before it counts.', 'Nothing is reported against a worker or contractor until a person reviews the evidence.'], ['Access', 'Access by role.', 'Who sees which feeds and events is set up with our team.']].map((v, i) => `<div class="val rv dl${i}"><small>${v[0]}</small><h4>${v[1]}</h4><p>${v[2]}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap narrow">${head('', 'BrikVision, answered.', '')}${faq([['What is AI CCTV monitoring for construction sites?', 'Software that analyses your site camera feeds to count people, log deliveries, check PPE and track visible progress, then sends numbers and alerts instead of footage.'], ['Do I need new cameras?', 'Usually not. Our team connects your existing cameras and checks coverage of the gate, work zones and stores.'], ['What can it detect?', 'People and headcount by zone, gate entries and deliveries, missing helmets and vests, people in restricted zones, and active work zones.'], ['How does it improve site safety?', 'PPE and zone alerts reach the safety lead while the gap is happening, with the frame attached.'], ['Does a person review alerts?', 'Yes. Nothing is reported against a worker or contractor until a person has reviewed the evidence.'], ['Is BrikVision available now?', 'BrikVision is on the roadmap and part of the Enterprise plan. Pilots are available on request. <a class="link" href="/book-a-demo">Request a pilot</a>']])}</div></section>
${explore('brikvision')}${cta('Put AI on your site cameras.', 'Tell us about your sites and cameras. We’ll scope a BrikVision pilot on one live project.', ['book-a-demo', 'Request a pilot'], ['pricing', 'See plans'])}`;

const REPORTS = [['DPR', 'Daily Progress Report', 'Updates, attendance, GRN'], ['DLR', 'Daily Labour Report', 'Selfie check-in and voice counts: attendance, hours and OT by team and contractor'], ['BOQ', 'Bill of Quantities', 'Drawings and measurements'], ['BBS', 'Bar Bending Schedule', 'Structural drawings: bar marks, shapes, diameters, cut lengths, weights'], ['EST', 'Estimation', 'BOQ, rates and consumption'], ['SCH', 'Schedule', 'Weekly plans and progress: plan vs actual and slippage'], ['FAB', 'Fabrication Drawing', 'Drawing library, latest revision tagged'], ['GRN', 'Goods Received Note', 'POs, gate and store entries'], ['STK', 'Stock Statement', 'GRN, issues and indents: opening, received, issued, closing']];
P.brikdocs = () => `
<section class="hero"><div class="wrap"><div class="split">
<div><div class="rv">${status('docs')}</div><h1 class="d1 rv dl1" style="font-size:clamp(44px,6vw,80px)">Every construction report, generated in a tap.</h1>
<p class="lead rv dl2">Reports are built from work your team already logged in Brikito. No late nights in Excel. Drawings are version-controlled, with the latest revision tagged on site.</p>
<div class="btns rv dl3">${go('book-a-demo', 'Book a demo')}<a class="btn btn-s" href="#reports" data-scroll="reports">See every report</a></div>
<div class="rv" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:30px">${['Ready in seconds', 'Built from logged work', 'Share or print as PDF'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div>
<div class="zoom"><div class="win"><div class="bar"><i></i><i></i><i></i><span>DPR-0612 · Skyline Tower B</span></div><div style="padding:22px;font-size:14px">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px"><div style="display:flex;gap:10px;align-items:center">${logo(26, 'black')}<b style="font-family:var(--ui);font-size:18px">Daily Progress Report</b></div><span class="pill p-fl">2 DAYS BEHIND</span></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px">${[['Manpower', '48/51'], ['Concrete', '142 cum'], ['Steel received', '4.2 t']].map(k => `<div style="background:var(--alt);border-radius:12px;padding:12px"><span class="muted" style="font-size:12px">${k[0]}</span><div style="font-family:var(--ui);font-size:22px;font-weight:600">${k[1]}</div></div>`).join('')}</div>
${[['Slab casting L7', '100%', '100%'], ['Blockwork L6', '+15%', '70%'], ['Steel received', '4.2 t', '38.6 t']].map(r => `<div style="display:grid;grid-template-columns:1fr 70px 70px;padding:10px 0;border-bottom:1px solid var(--line)"><span>${r[0]}</span><span class="muted">${r[1]}</span><b>${r[2]}</b></div>`).join('')}
<p class="muted" style="margin-top:14px;font-size:12.5px">Prepared by Brik AI at 18:05 from 5 site messages · Approved by Priya (PM)</p></div></div></div></div></div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap">${flow([['chat','The site logs the work','chat · voice · photos'],['brik','Brik structures it','figures linked to source','brikn'],['doc','Tap for the DPR','DPR-0612 · 18:05'],['check','Approved PDF','Priya (PM) · share or print','ok']])}</div></section>
<section class="sec"><div class="wrap">${head('The problem', 'The site did the work once. The office types it up three times.', '')}
${pfs([['Late nights in Excel.', 'The DPR is compiled from chats and memory.', 'The DPR is generated from the day’s updates, attendance and material entries.'], ['The wrong revision on site.', 'An outdated drawing gets forwarded on WhatsApp.', 'Every drawing is version-controlled, with the latest tagged.'], ['Reports that don’t agree.', 'The DPR says 4 t of steel. The stock statement says 3.6 t.', 'Every report draws on the same logged records.']])}</div></section>
<section class="sec alt" id="reports"><div class="wrap">${head('Report library', 'Every report your project needs. One tap each.', '', 'center')}
<div class="reports">${REPORTS.map((r, i) => `<div class="rep rv dl${i % 3}"><span class="code">${r[0]}</span><h4>${r[1]}</h4><p>${r[2]}</p></div>`).join('')}</div>
<p class="center muted rv" style="margin-top:30px">Also: Indent · Purchase order · Measurement book · Inspection · Snag list · Expense · and more</p></div></section>
<section class="sec"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Drawings & documents</p><h2 class="d2 rv">One library. The latest revision, always tagged.</h2><p class="lead rv">Drawings, structural plans, BOQs, agreements and certificates. Every revision tracked, the site’s latest tagged automatically, and linked into BrikChat threads.</p></div>
<div class="zoom">${TABS[4][3]()}</div></div></div></section>
<section class="sec alt"><div class="wrap"><div class="split">
<div class="zoom" style="display:flex;justify-content:center">${phone('Ask your documents', 'Specs · approvals · minutes', m('You', '10:12', 'Curing period for the L7 slab per spec?', null, true) + brik('<b>7 days moist curing</b> for OPC slabs.<br><span style="color:var(--muted)">Spec-CW-03, p.14</span>') + m('You', '10:13', 'Was the tile change approved?', null, true) + brik('<b>Yes</b>, approved by the client on 02 Jun.<br><span style="color:var(--muted)">APR-117</span>'), 'Ask about a spec…')}</div>
<div><p class="eyebrow rv">Ask your documents</p><h2 class="d2 rv">Get the page, not a guess.</h2><p class="lead rv">Search specs, method statements and approvals in plain language. Meeting minutes become action items with owners and dates.</p></div></div></div></section>
<section class="sec"><div class="wrap">${head('How it works', 'Logged once. Reported everywhere.', '')}${steps([['The site logs the work', 'Updates, attendance and material entries, as chat and voice.'], ['Brik structures it', 'Figures are extracted and linked to their source.'], ['Tap to generate', 'Pick the report and the period.'], ['Review and share', 'Approve, then share or print as PDF.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('Who it’s for', 'Less typing. More building.', '')}${boxes([['hat', 'Site engineer', 'Your evening back. Review the DPR, don’t write it.'], ['rupee', 'Quantity surveyor', 'Quantities that tie out across BOQ, BBS, GRN and stock.'], ['users', 'Project manager', 'Client-ready, branded PDFs for any period, on request.'], ['eye', 'Developer & owner', 'One version of the truth: drawings, approvals and reports, current and searchable.']], 'g4')}</div></section>
<section class="sec"><div class="wrap narrow">${head('', 'BrikDocs, answered.', '')}${faq([['What is a DPR?', 'A Daily Progress Report records the day’s work, manpower, materials, issues and next steps. BrikDocs builds it from what the team logged.'], ['What is a BBS?', 'A Bar Bending Schedule lists every reinforcement bar: mark, shape, diameter, cut length and weight, taken from the structural drawings.'], ['Which reports can BrikDocs generate?', 'DPR, DLR, BOQ, BBS, estimation, schedule, fabrication drawings, GRN and stock statements, plus indents, POs, measurement books, inspections, snag lists and expenses.'], ['Where does each report’s data come from?', 'From records already in Brikito: chat updates, attendance, indents, GRNs, drawings and plans. Each figure links to its source.'], ['How are drawing revisions handled?', 'Every upload is versioned. The latest revision is tagged, older ones are marked superseded.'], ['Is BrikDocs available now?', 'Standard DPR and DLR PDFs are in every plan. Comprehensive and client-ready reports are in Professional. The full suite, with AI document search and drawing revision control, is in Enterprise pilot. <a class="link" href="/pricing">See pricing</a>']])}</div></section>
${explore('brikdocs')}${cta('Close Excel. Tap for the report.', 'In 45 minutes we set up one live project and generate your first DPR from your team’s real messages.')}`;

P['how-it-works'] = () => `
<section class="hero" style="padding-bottom:60px"><div class="wrap"><div class="copy"><p class="eyebrow rv">How it works</p><h1 class="d1 rv dl1">Watch a site<br>run itself.</h1><p class="lead rv dl2">Five real workflows, played out in the app. Scroll at your own pace.</p></div></div></section>
${[
  ['01', 'Chat to approval', 'One message becomes a record.', ['Suresh types a request in the site chat.', 'Brik spots an indent and structures it.', 'The office sees the card immediately.', 'One tap approves it and drafts the PO.'], 'From chat chaos to an audit trail, in one message.', () => phone('Tower B · Site Team', '9:18', m('Suresh', '9:18', 'Need 50 bags of cement for Tower B slab by Friday.', ['TICKET', 't-tk']) + brik('Indent #142 created.') + `<div class="card-in"><div class="row"><b>Indent #142</b><span class="pill p-ok">APPROVED</span></div><div class="row"><span>Material</span><b>OPC 53 cement</b></div><div class="row"><span>Qty</span><b>50 bags</b></div><div class="row"><span>Site</span><b>Tower B · slab</b></div><div class="row"><span>Need by</span><b>Friday</b></div></div>` + brik('Indent #142 approved · PO drafted'))],
  ['02', 'Ask Brik anything', 'The site answers back.', ['Ask in plain language.', 'Get counted, flagged progress.', 'Ask a follow-up, like a conversation.'], 'Your site’s memory, on demand.', () => phone('Brik AI', 'online · always on', m('You', '18:02', 'What was my progress last week?', null, true) + brik('<b>Most of the week’s plan done.</b><br>• L7 slab shuttering finished<br>• Column cages C4 to C9 tied<br>• Block B plumbing first fix started<br><span style="color:var(--bad)">Waterproofing crew 2 days behind</span>') + m('You', '18:03', 'And my attendance last month?', null, true) + brik('<b>24 / 26</b> days present.'), 'Ask a follow-up…')],
  ['03', 'CCTV intelligence', 'Four feeds. One sentence each.', ['Your existing cameras, watched 24/7.', 'People and progress read from the frame.', 'Stock on the shelves counted.', 'Idle time flagged to the minute.'], 'Cameras you already have. Eyes you never did.', () => `<div style="width:100%"><div class="win" style="background:#0B0B0F;border-color:#1D1D22;padding:10px">${camGrid()}</div><div class="feed">${[['Progress', 'Slab shuttering ~60% · Tower B'], ['On site', '42 labour · 3 engineers'], ['Store', 'Cement 134 bags · steel 2.1 t'], ['Crew', 'Pour active 6.2 of 8 hrs · idle 14:10–14:40']].map(e => `<div><time style="font-family:var(--body);font-weight:600;color:var(--ink)">${e[0]}</time><span>${e[1]}</span><span></span></div>`).join('')}</div><p class="muted" style="font-size:13px;margin-top:10px">Simulated camera views.</p></div>`],
  ['04', 'Drawing to paperwork', 'Drop a drawing. Get the takeoff.', ['Drag in a structural drawing.', 'Pick BOQ, BBS or fabrication.', 'Brik reads dimensions from the sheet.', 'Quantities, bar schedule and bending sheet come out.'], 'Upload the drawing. The paperwork builds itself.', () => `<div class="win" style="width:100%"><div class="bar"><i></i><i></i><i></i><span>STR-104.pdf · Septic tank</span></div><div style="padding:20px;display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:13.5px"><div><b style="font-family:var(--ui)">BOQ</b>${[['Cement OPC 53', '80 bags'], ['Steel Fe550 · 10 mm', '752 kg'], ['RCC M25', '8.56 m³'], ['Shuttering', '64 m²'], ['Excavation', '22 m³']].map(r => `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div><div><b style="font-family:var(--ui)">BBS</b>${[['10 mm stirrup · 6" c/c', '412'], ['12 mm straight · 4.8 m', '96'], ['10 mm L-bend · 1.85 m', '124'], ['8 mm crank · 2.1 m', '64']].map(r => `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}<span class="chip" style="margin-top:12px"><span class="dot dev live"></span>Generating cutting plan</span></div></div></div>`],
  ['05', 'Cost, time, progress', 'It sees the slip. Then it plans the save.', ['Planned, earned and spent on one curve.', 'The gap shows cost. The bracket shows time.', 'Brik drafts a recovery plan: re-sequenced finishing, a night pour on L8, steel and cement pre-ordered.'], 'It doesn’t just show the slip. It plans the catch-up.', () => `<div class="win" style="width:100%"><div class="bar"><i></i><i></i><i></i><span>Tower B · cost and schedule</span></div><div style="padding:22px">${sCurve(false)}<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><span class="pill p-fl">~10 WEEKS BEHIND</span><span class="pill p-ok">RECOVERY PLAN READY</span><span class="pill p-lg">HANDOVER 14 MAR → 31 JAN</span></div></div></div>`],
].map((s, i) => `<section class="${i % 2 ? 'alt' : ''}"><div class="wrap"><div class="scene">
<div style="order:${i % 2}"><p class="num rv">Scene ${s[0]} · ${s[1]}</p><h2 class="d2 rv">${s[2]}</h2><ol class="rv">${s[3].map(x => `<li>${x}</li>`).join('')}</ol><p class="tagline rv">${s[4]}</p></div>
<div class="zoom" style="display:flex;justify-content:center">${s[5]()}</div></div></div></section>`).join('')}
<section class="sec"><div class="wrap">${head('And everything else', 'The rest of the toolbelt.', '')}
<div class="toolbelt">${[['Selfie attendance', 'Geofenced check-in, sent to payroll.'], ['Revision control', '“You’re on Rev C” before the wrong wall goes up.'], ['AI meeting minutes', 'Decisions and owners, drafted as the call ends.'], ['Auto DPR', 'Daily progress drafted from site photos and chat.'], ['Safety flags', 'Missing PPE and edge risks raised instantly.'], ['Multi-project', 'Switch projects without switching apps.'], ['Shared workspace', 'Developer and contractor on the same record.'], ['Voice to update', 'Hindi or Tamil voice note in, structured update out.']].map((t, i) => `<div class="rv dl${i % 3}" style="background:var(--alt)"><b>${t[0]}</b><span>${t[1]}</span></div>`).join('')}</div></div></section>
${cta('See it on your own project.', 'Book a pilot, and we’ll run these workflows on one of your live sites.', ['book-a-demo', 'Book a pilot'], ['pricing', 'See pricing'])}`;

const PLANS = [
  ['Standard', 'Start here', 'For contractors and developers who execute their own work.', 'On request', '', 'Free trial available', 'Enquire now', '#book-a-demo', ['Up to 2 active projects and 25 users', 'Materials & purchasing: indent → approval → issue → PR → PO → GRN', 'DPR and DLR from chat or voice, with photos', 'Labour & attendance: geofenced check-in, labour list, OT, labour bills', 'Tasks, issues and inquiries assigned and closed from chat', 'AI turns chat and voice into forms, in any Indian language', 'Standard DPR and DLR PDFs', 'Status tab with search and filters', 'Mobile app and Admin Console', 'Email and chat support']],
  ['Professional', 'Most popular', 'For teams that execute their own work and oversee contractors.', 'On request', '', 'Everything in Standard, plus', 'Enquire now', '#book-a-demo', ['Up to 5 active projects and 75 users', 'Contractor oversight: a coordination group per contractor and a performance dashboard', 'Planning and plan vs actual: schedule upload, voice weekly plans, day-by-day comparison', 'Delay and lag tracking: slippage, PPC, schedule and cost performance, forecast finish', 'Comprehensive DPR tied to the weekly plan, with work marked on drawings', 'Detailed DLR: team-wise attendance, trends, OT and exceptions', 'Quality and safety: inspections, snags, RFIs and non-conformities', 'RFQ and quote comparison', 'Branded, client-ready PDFs', 'Full Brik AI assistant', 'Management dashboard', 'Priority support']],
  ['Enterprise', 'Custom setup', 'For large real estate developers and general contractors.', 'On request', '', 'Pilot available on request', 'Enquire now', '#book-a-demo', ['Unlimited projects and users', 'BrikVision: AI photo checks for quality and PPE, delivery-note reading, receipt verification', 'BrikDocs: AI search across specs, method statements and approvals; minutes to action items', 'AI verification and risk: cross-checks against drawings, POs, deliveries, inspections and schedule', 'Quality systems: ITP library, NCR register, drawing revision control', 'Labour compliance: worker master, camera attendance, PF/ESI checks', 'Material control: long-lead alerts, specification checks, supplier performance', 'Custom AI workflows, report formats and ERP, accounting and camera integrations', 'SSO, advanced roles and data controls', 'Dedicated implementation team, on-site training, SLA-backed support']],
];
P.pricing = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Pricing</p><h1 class="d1 rv dl1">Pick the plan that fits how you build.</h1><p class="lead rv dl2">From your first project to a full portfolio. Tell us about your projects and we’ll send you a quote.</p></div></div></section>
<section class="sec-sm" style="padding-top:40px"><div class="wrap"><div class="plans">${PLANS.map((p, i) => `<div class="plan ${i === 1 ? 'hi' : ''} rv dl${i}"><div class="top"><h3 class="h4" style="font-size:26px">${p[0]}</h3><span class="chip" style="${i === 1 ? 'background:#2A2A30;color:#fff' : ''}">${p[1]}</span></div><p class="muted" style="margin-top:10px;font-size:15px">${p[2]}</p><div class="price">${p[3]}<small> ${p[4]}</small></div><p class="muted" style="font-size:14px">${p[5]}</p><ul>${p[8].map(f => `<li>${f}</li>`).join('')}</ul><a class="btn ${i === 1 ? 'btn-p' : 'btn-s'}" href="${p[7]}" ${i === 1 ? 'style="background:#fff;color:#000"' : ''}>${p[6]}</a></div>`).join('')}</div>
<div class="enq rv"><div><h3 class="h4" style="font-size:24px">Pricing that fits your projects.</h3><p class="muted" style="margin-top:6px">Every company builds differently, so we price to your projects and team. Call or write to us, and we’ll send a quote within one working day.</p></div><div class="btns" style="margin-top:0">${go('book-a-demo', 'Enquire for pricing')}<a class="btn btn-s" href="mailto:hey@brikito.com">hey@brikito.com</a></div></div></div></section>
<section class="sec alt"><div class="wrap">${head('Compare', 'Compare plans.', '', 'center')}<div class="cmpwrap rv"><table class="cmp"><thead><tr><th></th><th>Standard</th><th>Professional</th><th>Enterprise</th></tr></thead><tbody>${[
  ['Best for', 'Executors', 'Executors and overseers', 'Large developers and GCs'], ['Free trial', 'Yes', '—', 'Pilot on request'], ['Projects / users', '2 / 25', '5 / 75', 'Unlimited'], ['Materials & purchasing', 'Y', 'Y', 'Y'], ['DPR & DLR', 'Standard', 'Comprehensive', 'Custom formats'], ['Labour & attendance', 'Basic', 'Basic', 'Adds PF/ESI and camera'], ['Tasks, issues & inquiries', 'Y', 'Y', 'Y'], ['Planning & plan vs actual', '—', 'Y', 'Y'], ['Delay & lag analysis', '—', 'Y', 'Adds risk prediction'], ['Contractor oversight', '—', 'Y', 'Y'], ['Quality & safety', '—', 'Y', 'Adds ITP, NCR and AI checks'], ['RFQ & quote comparison', '—', 'Y', 'Y'], ['Brik AI assistant', 'Core', 'Full', 'Full + custom'], ['BrikVision & BrikDocs suite', '—', '—', 'Y'], ['Integrations & SSO', '—', '—', 'Y'], ['Support', 'Email and chat', 'Priority', 'Dedicated team'],
].map(r => `<tr>${r.map((c, j) => `<td>${j && c === 'Y' ? '<span class="yes" aria-label="Included"></span>' : j && c === '—' ? '<span class="no">—</span>' : c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></section>
<section class="sec"><div class="wrap narrow">${head('FAQs', 'Before you get started.', '')}${faq([['How much does Brikito cost?', 'Pricing depends on your projects, team size and the plan you choose. Enquire through the form or write to hey@brikito.com and we’ll send a quote within one working day.'], ['Can I upgrade later?', 'Yes. Move to Professional at any time. Your data and groups stay as they are.'], ['Is there a free trial?', 'Yes, on Standard. Enterprise teams can start with a pilot on one live project.'], ['Does the AI create anything without us?', 'No. Brik drafts; a person always confirms.'], ['Do you work in regional languages?', 'Yes: Tamil, Hindi, English and other Indian languages.']])}</div></section>
${cta('Ready to run your sites from one app?', 'Tell us about your projects and your team. We’ll recommend a setup.', ['book-a-demo', 'Talk to us'], ['how-it-works', 'How it works'])}`;

P.about = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Construction made simple</p><h1 class="d1 rv dl1">We’re building the operating system for construction.</h1><div class="btns rv dl2" style="justify-content:center">${go('book-a-demo', 'Talk to our team')}<a class="btn btn-s" href="#founder" data-scroll="founder">Meet the founder</a></div></div></div></section>
<section class="sec-sm"><div class="wrap"><div class="stats">${[['1', 'app in place of WhatsApp, registers, drawings, email and Excel'], ['4', 'products: Brik AI, BrikChat, BrikVision and BrikDocs'], ['7', 'Indian languages crews can speak or type in'], ['2026', 'pilot on live residential, metro and logistics sites']].map((s, i) => `<div class="stat rv dl${i}"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Our story</p><h2 class="d2 rv">Construction runs on chat. Its software never did.</h2><p class="lead rv">Site work is spread across WhatsApp groups, paper registers, drawing folders, email and spreadsheets. Most construction software fails for one reason: the site never adopts it. Brikito is simple enough for the crew, and Brik AI structures everything for the office.</p></div>
<div class="mascot zoom"><span class="mglow" aria-hidden="true"></span><img src="/img/brik-o.webp" alt="Brik, the Brikito mascot"><span class="mshadow" aria-hidden="true"></span></div></div></div></section>
<section class="sec"><div class="wrap"><div class="g2">
<div class="box rv" style="background:var(--alt);border:0;padding:44px"><p class="eyebrow">Our mission</p><h3 class="d3" style="margin:0">Make construction simple to run, for every site team.</h3></div>
<div class="box rv dl1" style="background:#0B0B0F;color:#fff;border:0;padding:44px"><p class="eyebrow" style="color:#8E8E95">Our vision</p><h3 class="d3" style="margin:0">The AI operating system for real estate development.</h3></div></div></div></section>
<section class="sec dark"><div class="wrap"><div class="secthead rv"><p class="eyebrow">What we stand for</p><h2 class="d2">Four non-negotiables, written before the code.</h2></div>
<div class="vals">${VALS.map((v, i) => `<div class="val rv dl${i}"><small>0${i + 1} · ${v[0]}</small><h4>${v[1]}</h4><p>${v[2]}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head('Pilot · 2026', 'Already running on live sites.', '')}
<div class="stats">${[['6→1', 'tools consolidated into one app'], ['3', 'live projects from one login'], ['92%', 'on-site attendance captured by selfie'], ['9 days', 'schedule slip surfaced live']].map((s, i) => `<div class="stat rv dl${i}"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
<p class="muted rv" style="margin-top:50px">Piloting with Gofar Group. SR Ilangovan, Director, approves the day’s indents from the Brikito app.</p>
<div style="margin-top:80px">${roadmap()}</div></div></section>
<section class="sec alt" id="founder"><div class="wrap"><div class="split">
<div class="rv founder-photo"><img src="/images/team/aashiq-ahamed.jpg" width="880" height="1100" alt="Aashiq Ahamed, Founder of Brikito" loading="lazy" decoding="async"></div>
<div><p class="eyebrow rv">Meet the founder</p><h2 class="d2 rv">Aashiq Ahamed</h2><p class="lead rv">Founder, Brikito. Construction tech and AI entrepreneur.</p>
<p class="rv" style="margin-top:20px;font-size:17px;color:#2B2B31;max-width:520px">Before Brikito, Aashiq ran a construction company for nine years, delivering residential, commercial and industrial projects and his own real estate developments. Brikito is the tool he wanted on his own sites.</p>
<div class="btns rv">${go('book-a-demo', 'Talk to Aashiq’s team')}<a class="btn btn-s" href="https://www.instagram.com/brikitoai/">Instagram</a></div></div></div></div></section>
<section class="sec"><div class="wrap center">${head('', 'Want to build the future of construction with us?', 'We’re hiring builders, engineers and designers who care about sites as much as software. Write to hey@brikito.com.', 'center')}<div class="btns rv"><a class="btn btn-p" href="mailto:hey@brikito.com">Get in touch</a></div></div></section>
${cta('Let’s build your next project together.', 'hey@brikito.com', ['book-a-demo', 'Book a demo'], ['pricing', 'See pricing'])}`;

const POSTS = [
  ['How AI Assistants Help Site Engineers Every Day', 'Technology & AI', 5, '10 Dec 2026', 'Eight jobs an AI assistant can take off a site engineer’s plate, what it should never do alone and how to start.'],
  ['Selfie Attendance for Construction Workers: How It Works', 'Site management', 5, '10 Dec 2026', 'How selfie check-in stops proxy attendance, how to roll it out fairly, and the privacy rules to follow.'],
  ['How AI CCTV Detects Missing Helmets and Vests', 'Technology & AI', 5, '10 Dec 2026', 'How AI on site cameras spots missing helmets and vests, what affects accuracy and how to use it responsibly.'],
  ['Construction Cost Per Sq Ft in Chennai (2026)', 'Cost control', 6, '2 Dec 2026', 'December 2026 rates by quality and area, material prices, flood and coastal costs, and approvals for small houses.'],
  ['How to Manage Multiple Construction Site WhatsApp Groups Without Losing Updates', 'Planning & workflow', 5, '2 Dec 2026', 'Why updates get lost across site groups, the warning signs and nine practical fixes for running them better.'],
  ['What Is a GRN in Construction and How to Record It', 'Cost control', 4, '2 Dec 2026', 'What a goods receipt note includes, how to record one at the gate and how it links the indent, PO and invoice.'],
  ['Material Indent Format and Approval Process', 'Cost control', 4, '26 Nov 2026', 'The indent format, an approval process and matrix, an indent register and a free Excel template.'],
  ['BOQ Format in Excel (Free Template)', 'Cost control', 4, '26 Nov 2026', 'A five-sheet BOQ format with a sample, Excel tips and a free linked template for Excel and Google Sheets.'],
  ['How to Recover a Delayed Construction Project', 'Planning & workflow', 5, '26 Nov 2026', 'Measure the real delay, clear blockers, then re-sequence, fast-track and crash only the critical path.'],
  ['How to Track Labour Attendance on a Construction Site', 'Site management', 5, '24 Nov 2026', 'Eight steps, the check-in methods compared and a worked example of checking bills against signed records.'],
  ['PPE List for Construction Sites: A Practical Checklist', 'Site management', 5, '24 Nov 2026', 'Core and task-specific PPE, a daily checklist, when to replace each item and how to record compliance.'],
  ['Types of Foundation in Building Construction', 'Planning & workflow', 6, '24 Nov 2026', 'Isolated, combined, strip and raft footings, piles and caissons, how engineers choose and a sizing example.'],
  ['Construction Cost Per Sq Ft in India (2026)', 'Cost control', 5, '19 Nov 2026', 'Indicative 2026 rates by specification and city, a worked example and what most quotes leave out.'],
  ['Daily Labour Report (DLR) Format for Construction Sites', 'Site management', 4, '19 Nov 2026', 'Fields, a filled sample, common mistakes and a free Excel template that checks contractor bills.'],
  ['What Is an AI Operating System for Construction?', 'Technology & AI', 4, '19 Nov 2026', 'What the term means, the layers it includes, a site example and how it differs from software and chatbots.'],
  ['What Is a Material Indent in Construction?', 'Cost control', 5, '16 Nov 2026', 'What an indent includes, who raises and approves it, and how it becomes a purchase order and GRN.'],
  ['How to Prepare a BOQ, Step by Step', 'Cost control', 7, '16 Nov 2026', 'Nine steps from drawings and take-off to rate analysis and checks, with a worked example and IS 1200.'],
  ['Why Construction Projects Get Delayed: 15 Causes', 'Planning & workflow', 6, '16 Nov 2026', 'Fifteen causes from late drawings and approvals to materials, labour, weather and rework, and how to track them.'],
  ['Real Estate Development Process: From Land to Handover', 'Planning & workflow', 8, '11 Nov 2026', 'Eight stages from land due diligence and feasibility to RERA, construction and handover, with the gate at each one.'],
  ['Contractor and Subcontractor Management: A Complete Guide', 'Site management', 8, '11 Nov 2026', 'Prequalification, work orders, look-aheads, area handovers, measurement-based payment, back-charges and close-out.'],
  ['Stages of House Construction: A Step-by-Step Guide With Checks', 'Planning & workflow', 8, '11 Nov 2026', 'Every stage of building an RCC house, from foundation to handover, and what to check before it’s covered up.'],
  ['Best AI Construction Management Software in 2026: How to Choose', 'Technology & AI', 8, '7 Nov 2026', 'What AI construction software does, 8 criteria, the top AI construction tools by type, and how to choose one.'],
  ['AI Construction Management Software in India: Chennai, Bengaluru and Coimbatore', 'Technology & AI', 7, '7 Nov 2026', 'How AI construction software works on Indian sites, with city guides for Chennai, Bengaluru and Coimbatore.'],
  ['AI Construction Management Software in the UAE and Singapore', 'Technology & AI', 5, '7 Nov 2026', 'How AI helps contractors in Dubai, the UAE, Singapore and Sri Lanka with multilingual crews, safety and reporting.'],
  ['AI Construction Site Chat: The WhatsApp Alternative That Turns Messages Into Work', 'Technology & AI', 5, '7 Nov 2026', 'How AI site chat tags messages and voice notes, and turns site requests into indents the PM approves in one tap.'],
  ['AI CCTV for Construction Sites: Headcount, PPE and Progress Monitoring', 'Technology & AI', 6, '7 Nov 2026', 'How computer vision on your existing CCTV gives live headcount, delivery logs, PPE alerts and progress monitoring.'],
  ['Construction Document Control: Drawings, Revisions and Approvals', 'Site management', 8, '6 Nov 2026', 'Drawing registers, numbering, status codes, transmittals, and a workflow that keeps superseded drawings off site.'],
  ['Construction Site Safety and Quality Management: A Practical Guide', 'Site management', 8, '6 Nov 2026', 'Hazard controls, permits, PPE, toolbox talks, ITPs, hold points, defects and NCRs.'],
  ['Construction Management Software: The Complete Buyer’s Guide', 'Technology & AI', 9, '6 Nov 2026', 'Software types, a feature checklist, pricing models, demo questions and a seven-step selection process.'],
  ['Construction Site Communication: The Complete Guide for Developers and Contractors', 'Site management', 10, '5 Nov 2026', 'Channels, a communication matrix, a daily rhythm, and how to write site messages people can act on.'],
  ['Construction Site Documentation: Every Report a Project Needs', 'Site management', 10, '5 Nov 2026', 'Required records, their owners and frequency, plus IS 456 cube sampling and RERA updates.'],
  ['Construction Labour Management: Attendance, Productivity and Payroll', 'Site management', 10, '5 Nov 2026', 'Manpower planning, attendance controls, output per labour-day, contractor bill checks and the new labour codes.'],
  ['Daily Progress Report (DPR) in Construction: Format, Template and How to Automate It', 'Site management', 10, '2 Nov 2026', 'What goes in a DPR, a worked example and format, and how to automate it.'],
  ['Building Construction Process Step by Step', 'Planning & workflow', 13, '2 Nov 2026', 'Eight stages from approvals to handover, the hold points between them, and where time is lost.'],
  ['Construction Material Management: From Indent to Consumption', 'Cost control', 11, '2 Nov 2026', 'Indent, purchase order, goods receipt, storage, issue and reconciliation, step by step.'],
  ['Construction Cost Control: A Practical Guide for Developers', 'Cost control', 11, '2 Nov 2026', 'Budgets, commitments, earned value, and the site events that drive cost variances.'],
  ['Construction Scheduling and Delay Management Guide', 'Planning & workflow', 11, '2 Nov 2026', 'Master programmes, daily plans, the critical path, PPC, delay types and recovery.'],
  ['Construction in India, UAE, Singapore and Sri Lanka: A Market Guide', 'Planning & workflow', 12, '2 Nov 2026', 'Regulations and grading systems across four markets, and the site problems they share.'],
  ['Your BOQ can be 100% correct and your project can still lose money.', 'Cost control', 6, '1 Nov 2026', 'Why accurate estimates don’t guarantee cost control, and the execution gaps that erode margin.'],
  ['The 7 construction updates nobody should have to ask for.', 'Site management', 5, '31 Oct 2026', 'Progress, manpower, materials, tasks, documents, delays and budget. They should arrive on their own.'],
  ['What if your construction project had a brain?', 'Technology & AI', 7, '30 Oct 2026', 'How AI helps teams find information, structure updates and flag what needs attention.'],
  ['The most dangerous drawing on a construction site.', 'Planning & workflow', 6, '29 Oct 2026', 'A good drawing that’s no longer the latest revision.'],
  ['Rework isn’t always a labour problem.', 'Site management', 4, '28 Oct 2026', 'Check instructions, revisions, approvals and handoffs before blaming the crew.'],
  ['Where does a construction project actually lose time?', 'Planning & workflow', 5, '27 Oct 2026', 'Delays often start as small waits between decisions, approvals and teams.'],
];
const SLUGS = ['blog-ai-assistant-for-site-engineers', 'blog-selfie-attendance-construction', 'blog-ai-ppe-detection', 'blog-construction-cost-chennai', 'blog-construction-whatsapp-groups', 'blog-grn-in-construction', 'blog-material-indent-format', 'blog-boq-format-excel', 'blog-recover-delayed-construction-project', 'blog-labour-attendance-construction-site', 'blog-ppe-for-construction', 'blog-types-of-foundation', 'blog-construction-cost-per-sq-ft-india', 'blog-daily-labour-report-construction', 'blog-ai-operating-system-for-construction', 'blog-material-indent-construction', 'blog-how-to-prepare-boq', 'blog-causes-of-delays-in-construction', 'blog-real-estate-development-process', 'blog-subcontractor-management', 'blog-stages-of-house-construction', 'blog-best-ai-construction-management-software', 'blog-ai-construction-software-india', 'blog-ai-construction-software-uae-singapore', 'blog-ai-construction-site-chat', 'blog-ai-cctv-construction-site-monitoring', 'blog-construction-document-control', 'blog-construction-site-safety-and-quality', 'blog-construction-management-software', 'blog-construction-site-communication', 'blog-construction-site-documentation', 'blog-construction-labour-management', 'blog-daily-progress-report-construction', 'blog-building-construction-process', 'blog-construction-material-management', 'blog-construction-cost-control', 'blog-construction-scheduling', 'blog-construction-market-guide', 'blog-boq-cost-overruns', 'blog-seven-site-updates', 'blog-ai-construction', 'blog-drawing-revisions', 'blog-rework-coordination', 'blog-where-time-goes'];
const coverFor = (cat, i) => {
  const pat = { 'Site management': 'chat', 'Technology & AI': 'ai', 'Cost control': 'rupee', 'Planning & workflow': 'clock', 'Project management': 'layers' }[cat] || 'doc';
  const dk = i % 3 === 1;
  return `<div class="cov" style="background:${dk ? '#0B0B0F' : 'var(--alt)'};display:flex;align-items:center;justify-content:center">${ic(pat, 44, dk ? '#fff' : '#0B0B0F', 1.3)}<span style="position:absolute;left:18px;bottom:14px;font-size:12px;font-weight:600;color:${dk ? '#8E8E95' : 'var(--muted)'}">${cat}</span></div>`;
};
P.journal = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy"><p class="eyebrow rv">The Brikito Journal</p><h1 class="d1 rv dl1">Better projects start with better information.</h1><p class="lead rv dl2">Practical ideas on site coordination, cost control, construction technology and AI.</p></div></div></section>
<section class="sec-sm" style="padding-top:30px"><div class="wrap">
<a class="rv feat-post" href="/blog-construction-information-management" style="display:grid;grid-template-columns:1.1fr 1fr;border-radius:var(--r-xl);overflow:hidden;background:#0B0B0F;color:#fff">
<div style="padding:56px;display:flex;flex-direction:column;gap:18px"><span class="chip" style="background:#1D1D22;color:#D6D6DA;align-self:flex-start">Editor’s pick · Project management</span><h2 class="d3">Your construction project doesn’t have a communication problem. It has an information problem.</h2><p style="color:#A1A1A8">Updates scattered across chats, calls, spreadsheets and drawings cost teams their context. How to spot the gaps, and bring project information together.</p><span style="color:#8E8E95;font-size:14px">8 min read · 2 Nov 2026</span><span class="link" style="color:#9DB3FF">Read the story ${chev}</span></div>
<div style="background:#141417;display:flex;align-items:center;justify-content:center;padding:40px">${logo(160, 'grad')}</div></a>
<div style="margin-top:80px">${head('', 'Latest thinking.', 'Useful perspectives for people who plan, build and manage projects.')}</div>
<div class="filters" data-filters>${['All stories', 'Site management', 'Cost control', 'Technology & AI', 'Planning & workflow'].map((f, i) => `<button class="${i ? '' : 'on'}" data-f="${f}">${f}</button>`).join('')}<input type="search" placeholder="Search articles" aria-label="Search articles" data-q></div>
<div class="posts" data-posts>${POSTS.map((p, i) => `<a class="post rv dl${i % 3}" href="/${SLUGS[i]}" data-cat="${p[1]}" data-t="${p[0].toLowerCase()} ${p[4].toLowerCase()}">${coverFor(p[1], i)}<div class="bd"><small>${p[2]} min read · ${p[3]}</small><h3>${p[0]}</h3><p>${p[4]}</p><span class="link">Read article ${chev}</span></div></a>`).join('')}</div><nav class="pager" data-pager aria-label="Journal pages"></nav>
<p class="center muted" data-empty style="display:none;margin-top:30px">No articles match that search. Try a different keyword or category.</p></div></section>
${cta('Put better information to work.', 'See how Brikito turns site chat into records, reports and decisions.')}`;

P['book-a-demo'] = () => `
<section class="hero dm-hero" style="padding-bottom:40px"><div class="wrap"><div class="split" style="align-items:start">
<div class="dm-intro"><p class="eyebrow rv">A closer look at Brikito</p><h1 class="d2 rv dl1">See what your team can do with everything connected.</h1>
<p class="lead rv dl2">A 45-minute session. We set your team up on one live project, with site chat, Brik AI and reports running the same day.</p>
<ul class="list rv dl3 dm-hide"><li>${ic('layers')}<span><b>Start with your workflow.</b> We tailor the walkthrough to how your sites run today.</span></li><li>${ic('bolt')}<span><b>See Brikito in action.</b> Messages turning into indents, reports and approvals.</span></li><li>${ic('chat')}<span><b>Get your questions answered.</b> No pressure, no obligation.</span></li></ul>
<div class="rv dm-hide" style="display:flex;gap:16px;align-items:center;margin-top:38px;padding-top:28px;border-top:1px solid var(--line)"><img src="/img/brik-head-v2.webp" alt="" style="width:56px;height:56px;border-radius:50%;flex:none"><p class="muted" style="font-size:15px">Brik will be in the demo too. Ask it anything about the sample project.</p></div></div>
<form class="form rv dl2" id="demoRequestForm" data-form novalidate><h2 class="full h4" style="font-size:26px">Let’s find the right fit.</h2><p class="full muted" style="margin-top:-6px;font-size:15px">Four quick details. Our team will reply within one working day.</p><div class="hp" aria-hidden="true"><label for="website">Website</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div><input type="hidden" name="lastName" value=""><label class="full">Your name<input id="firstName" name="firstName" required autocomplete="name"></label><label>Email<input type="email" id="workEmail" name="workEmail" autocomplete="email" placeholder="you@company.com"></label><label>Or WhatsApp<input type="tel" id="whatsapp" name="whatsapp" autocomplete="tel" inputmode="tel" placeholder="+91 98765 43210"></label><p class="full hint" id="contactHint">Give us an email or a WhatsApp number, whichever you prefer.</p><label>Company<input id="company" name="company" required autocomplete="organization"></label><label>Your role<select id="role" name="role" required><option value="">Select</option><option>Developer / Real Estate Owner</option><option>Contractor</option><option>PMC / Consultant</option><option>Project Manager</option><option>Site Engineer</option><option>Architect / Designer</option><option>Other</option></select></label><label class="full" id="otherRoleField" hidden>Please specify your role<input id="otherRole" name="otherRole" autocomplete="organization-title"></label><details class="full more" id="moreDetails"><summary>Add more details <span class="opt">(optional)</span></summary><div class="more-in"><label>Team size<select id="teamSize" name="teamSize"><option value="">Select</option><option>1–10</option><option>11–50</option><option>51–200</option><option>201–500</option><option>500+</option></select></label><label>Country / region<select id="region" name="region"><option value="">Select</option><option>India</option><option>Sri Lanka</option><option>United Arab Emirates</option><option>Singapore</option><option>Other</option></select></label><label class="full" id="otherRegionField" hidden>Please specify your country / region<input id="otherRegion" name="otherRegion" autocomplete="country-name"></label><label class="full">What would you like to improve?<textarea id="challenge" name="challenge" placeholder="Material tracking, daily reports, contractor oversight…"></textarea></label></div></details><button class="btn btn-p full" type="submit" style="justify-content:center">Request my demo</button><button class="btn btn-s full wa-alt" type="button" data-wa-direct style="justify-content:center"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>Prefer WhatsApp? Chat with us</button><p class="full form-msg" id="formMessage" role="status" aria-live="polite"></p><p class="full note">By submitting, you agree Brikito may contact you about your request. See our <a class="link" href="/privacy">privacy policy</a>.</p></form>
<ul class="list dm-mob"><li>${ic('layers')}<span><b>Start with your workflow.</b> We tailor the walkthrough to how your sites run today.</span></li><li>${ic('bolt')}<span><b>See Brikito in action.</b> Messages turning into indents, reports and approvals.</span></li><li>${ic('chat')}<span><b>Get your questions answered.</b> No pressure, no obligation.</span></li></ul>
</div></div></section>
<section class="sec alt"><div class="wrap">${head('A connected workspace', 'Less switching between tools. More clarity across the work.', '', 'center')}${boxes([['chat', 'Communication', 'Site chat, DMs, meetings and mail in one place.'], ['ai', 'Intelligence', 'Brik AI answers, drafts and flags from live data.'], ['dash', 'Visibility', 'Progress, manpower and materials, live.'], ['doc', 'Documents', 'Reports and drawings, current and searchable.']], 'g4')}</div></section>`;

P.privacy = () => `
<section class="hero" style="padding-bottom:20px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Legal</p><h1 class="d1 rv dl1">Privacy policy</h1><p class="lead rv dl2">Brikito is a site-management app for construction companies. This policy explains what we collect, why, and your rights under India’s DPDP Act, 2023.</p><p class="rv dl3" style="margin-top:14px"><span class="chip">Last updated: 12 November 2026</span> <span class="chip">India · DPDP Act, 2023</span></p></div></div></section>
<section class="sec-sm"><div class="wrap"><div class="prose" style="margin:0 auto">${window.__PRIVACY_HTML__ || ''}</div></div></section>`;

P['brik-ai-policy'] = () => `
<section class="hero" style="padding-bottom:20px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Legal</p><h1 class="d1 rv dl1">Generative AI (Brik AI)</h1><p class="lead rv dl2">What Brik AI does, which AI models it runs on, how your project data is handled, and how people stay in control.</p></div></div></section>
<section class="sec-sm"><div class="wrap"><div class="prose" style="margin:0 auto">${window.__AI_POLICY_HTML__ || ''}</div></div></section>`;

const MODS = [
  ['Home', 'dash', 'The project at a glance: progress, schedule, labour, safety, and what Brik found today.'],
  ['Internal', 'check', 'Approvals, your team today, labour, store and quality, with what’s waiting on you.'],
  ['Chat', 'chat', 'Site, indent, purchase, quality and drawing groups, one chat per subcontractor, and Brik.'],
  ['Status', 'layers', 'Every record in one list: DPRs, tasks, indents, receipts, NCRs, by type or by person.'],
  ['Activity', 'clock', 'What happened on site, as it happened, with Brik’s photo checks.'],
  ['Media', 'cam', 'Every site photo and video, tagged by date, level and activity.'],
  ['Documents', 'draw', 'Drawings and documents with the latest revision always tagged.'],
  ['Mail', 'mail', 'A project mailbox Brik can read and draft from.'],
  ['Subcontractors', 'users', 'Submittals, bills and one chat for each subcontractor.'],
  ['Client', 'send', 'Submittals and transmittals to the client, tracked to the reply.'],
  ['Labour', 'hat', 'The daily manpower board, attendance and labour bills.'],
  ['Store', 'box', 'Stock, receipts, issues and indents, reconciled.'],
  ['Finance', 'rupee', 'Bills, payments and cost against plan.'],
  ['Team & Control', 'lock', 'People, roles, approval rules and project settings.'],
];
P.console = () => `
<section class="hero" style="padding-bottom:30px"><div class="wrap"><div class="copy">
<div class="rv">${status('live')}</div>
<h1 class="d1 rv dl1">Brikito Console.</h1>
<p class="lead rv dl2">One place to run every project. Chat, Brik AI, reports, cameras and mail all live here, on the same people, records and approvals.</p>
<div class="btns rv dl3" style="justify-content:center">${go('book-a-demo', 'Book a demo')}<a class="btn btn-s" href="https://app.brikito.com/signup" target="_blank" rel="noopener">Sign in</a></div></div>
<div class="zoom" style="margin-top:70px">${laptop('console-home', 'Brikito Console home: Skyline Residency Tower B, day 258, 46.2% done, 97 of 102 on site')}</div></div></section>
<section class="sec"><div class="wrap">${head('The base platform', 'Every Brikito product sits on the Console.', 'Sign in once. Every product shares the same projects, people, permissions and records, so nothing is typed twice and nothing gets lost between apps.', 'center')}${stack()}</div></section>
<section class="sec alt"><div class="wrap">${head('All-in-one', 'Everything the project needs, in one sidebar.', 'Fourteen workspaces, each one fed by the site chat and kept up to date by Brik.')}
<div class="mods">${MODS.map((mm, i) => `<div class="mod rv dl${i % 3}"><span class="ico">${ic(mm[1], 20)}</span><b>${mm[0]}</b><p>${mm[2]}</p></div>`).join('')}</div></div></section>
${[
  ['console-chat', 'Chat', 'The site chat, inside the Console.', 'Every group, every subcontractor and the client in one inbox. Photos, voice notes and issues land here, and Brik turns them into records.', ['Site, indent, purchase, quality and drawing groups', 'One chat for each subcontractor', 'Issues and NCRs raised straight from a photo']],
  ['console-status', 'Status', 'Every record. One list.', 'DPRs, tasks, indents, receipts, inspections and NCRs, from every person and every chat, filterable in a click.', ['Grouped by kind: reports, work, materials, purchase', 'Who did what, and when', 'Brik’s drafts sit beside your team’s work']],
  ['console-labour', 'Labour', 'Today’s manpower, signed off.', 'The daily manpower record builds itself from the DLRs and the gate check-in: every team and subcontractor, trade by trade, against plan.', ['Committed vs actual, by team and trade', 'Short today and tomorrow’s plan', 'Share to the site group in one tap']],
  ['console-subs', 'Subcontractors', 'Every subcontractor, one workspace.', 'Submittals, transmittals, bills and a dedicated chat for each subcontractor, with whose turn it is and what’s overdue.', ['Mobilisation, quality and commercial papers', 'Whose turn it is, and since when', 'RA bills tracked to approval']],
].map((f, i) => `<section class="sec ${i % 2 ? 'alt' : ''}"><div class="wrap"><div class="feat ${i % 2 ? 'rev' : ''}">
<div><p class="eyebrow rv">${f[1]}</p><h2 class="d2 rv">${f[2]}</h2><p class="lead rv">${f[3]}</p><ul class="list rv" style="gap:12px">${f[4].map(x => `<li>${ic('check', 20)}<span>${x}</span></li>`).join('')}</ul></div>
<div class="zoom"><div class="shot"><img src="/img/${f[0]}.webp" alt="Brikito Console · ${f[1]}" loading="lazy"></div></div></div></div></section>`).join('')}
<section class="sec"><div class="wrap">${head('One console, every role', 'Set up for how you work. On every project.', 'Brik asks a few simple questions when you create a project. The Console then shows what your role on that project needs.', 'center')}
${boxes([['hat', 'Builder', 'You do the work with your own team and subcontractors. Labour, store, DPRs and bills come first.'], ['layers', 'General contractor', 'You manage package contractors and report to the client. Submittals, transmittals and vendor scores come first.'], ['eye', 'Client', 'You own the project. Progress, quality and payments, without chasing anyone.']])}</div></section>
<section class="sec alt"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Web and mobile</p><h2 class="d2 rv">The office on the Console. The site on the app.</h2><p class="lead rv">Managers run the project from the Console on a laptop. Site teams join by phone number and work from the mobile app. Both see the same records, live.</p><div class="btns rv">${go('brikchat', 'See the mobile app', 'btn btn-s')}</div></div>
<div class="zoom" style="display:flex;justify-content:center">${heroPhone}</div></div></div></section>
${cta('Run every project from one place.', 'In 45 minutes we set up one live project on the Brikito Console, with your team and your real messages.', ['book-a-demo', 'Book a demo'], ['pricing', 'See pricing'])}`;


// ---------------- new product pages (Brik Agents, Brik Robotics, Brikito App, Solutions) ----------------
P['brik-agents'] = () => `
<section class="hero"><div class="wrap"><div class="split">
<div><div class="rv">${status('agents')}</div><h1 class="d1 rv dl1" style="font-size:clamp(44px,6vw,80px)">AI that manages construction.</h1>
<p class="lead rv dl2">Brik Agents take the routine work off your team. Each agent owns one job, like raising indents, preparing the daily report or chasing approvals. It works from your project’s chats, records and drawings, and asks a person before anything goes out.</p>
<div class="btns rv dl3">${go('book-a-demo', 'Book a demo')}<a class="btn btn-s" href="#agents" data-scroll="agents">Meet the agents</a></div>
<div class="rv" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:30px">${['One job per agent', 'Works from live project data', 'Asks before it acts'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div>
<div class="zoom" style="display:flex;justify-content:center">${phone('Brik Agents', 'Tower B · 4 agents working', m('Suresh · Contractor', '9:18', '▶ 0:21 · Tamil voice note', ['VOICE NOTE', 't-en']) + brik('<b>Indent Agent:</b> raised IND-2041 from Suresh’s voice note. 50 bags OPC 53 for Block B. Only 12 on hand.') + `<div class="card-in"><div class="row"><b>IND-2041</b><span class="tag t-tk" style="margin:0">NEEDS YOU</span></div><div class="row"><span>Material</span><b>OPC 53 · 50 bags</b></div><div class="row"><span>Vendor</span><b>UltraTech · usual</b></div><div class="row"><span>Approver</span><b>Priya (PM)</b></div><div class="acts"><i>Edit</i><i class="pr">Approve</i></div></div>` + brik('<b>DPR Agent:</b> today’s report is drafted from 5 site messages. Waiting for Priya.'), 'Ask an agent…')}</div></div></div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap">${flow([['mic', 'Voice note from site', 'Suresh · 9:18'], ['brik', 'Indent Agent picks it up', 'quantity · grade · stock', 'brikn'], ['send', 'Draft sent for approval', 'Priya (PM)'], ['check', 'Approved in one tap', 'PO-2291 · UltraTech', 'ok']])}</div></section>
<section class="sec"><div class="wrap">${head('Why agents', 'Your team’s day goes on work a machine could prepare.', 'Retyping messages, chasing approvals and building reports at night. None of it needs a person to start it. All of it needs a person to sign it off.')}
${pfs([['Site messages get retyped.', 'A voice note asks for cement. Someone in the office turns it into an indent by hand.', 'The Indent Agent turns it into an indent with quantity, grade and location, and checks stock.'], ['Approvals wait on one phone.', 'The PM is on another site and the order sits for a day.', 'The Approval Agent reminds the right person, with stock, cost and history attached.'], ['Reports are built at 9 PM.', 'Engineers copy the day’s updates into Excel after work.', 'The DPR Agent drafts the daily report from what the site already posted.']])}</div></section>
<section class="sec alt" id="agents"><div class="wrap">${head('The agents', 'Six agents. Each one owns a job.', 'They work across chat, materials, documents and the dashboard, on the same project records your team uses.', 'center')}
${boxes([['box', 'Indent Agent', 'Turns a material request in chat or a voice note into an indent, checks stock and drafts the PO.', 'CHAT · INDENT · PO'], ['doc', 'DPR Agent', 'Prepares the daily progress and labour reports from the day’s updates, attendance and deliveries.', 'DPR · DLR · DAILY'], ['send', 'Approval Agent', 'Follows up on pending approvals and reminds the right person with the details attached.', 'REMIND · ROUTE · TRACK'], ['flag', 'Stock Agent', 'Watches stock against daily use and warns before a material runs out.', 'STOCK · DAILY USE · ALERTS'], ['draw', 'Drawing Agent', 'Keeps the latest revision in front of the site and answers “which drawing is latest?”', 'REVISIONS · ON SITE'], ['users', 'Client Update Agent', 'Drafts the progress update for the owner or client, with numbers and photos.', 'WEEKLY · OWNER · CLIENT']])}</div></section>
<section class="sec"><div class="wrap">${head('How an agent works', 'It prepares the work. You decide.', '')}${steps([['It listens', 'Reads chats, voice notes, photos and records on the project, in your own native language.'], ['It checks', 'Looks up stock, drawings, the schedule and your approval rules.'], ['It drafts', 'Prepares the indent, report, reminder or reply, linked to its source.'], ['You approve', 'Nothing is sent, ordered or published until a person confirms it.']])}</div></section>
<section class="sec alt"><div class="wrap narrow">${head('Brik AI and Brik Agents', 'Brik AI answers. Brik Agents get the work ready.', '', 'center')}
<div class="vs rv"><div class="h"></div><div class="h">Brik AI</div><div class="h">Brik Agents</div>${[['How it starts', 'You ask a question', 'Work arrives from site'], ['What it does', 'Answers and drafts on request', 'Picks up the job and prepares it'], ['Example', '“How much cement is left?”', 'Indent raised from a voice note'], ['Who signs off', 'You', 'You']].map(r => `<div class="k">${r[0]}</div><div class="muted">${r[1]}</div><div class="b">${r[2]}</div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head('You stay in control', 'Agents work for your team, under your rules.', '', 'center')}${boxes([['shield', 'Approval on every action', 'You set who approves what. Agents never send, order or publish on their own.'], ['lock', 'Scoped by role', 'An agent only works with what that project and role allow.'], ['link', 'A trail behind every draft', 'Each draft links to the message, record or drawing it came from.']])}</div></section>
<section class="sec alt"><div class="wrap narrow">${head('', 'Brik Agents, answered.', '')}${faq([['What is an AI agent for construction?', 'Software that picks up a routine job on a project, such as raising an indent or preparing the daily report, does the preparation, and hands it to a person to approve.'], ['Do agents act on their own?', 'No. Agents prepare the work. A person approves before anything is sent, ordered or published.'], ['How are they different from Brik AI?', 'Brik AI answers when you ask. Agents start when work arrives from site and get it ready for you. <a class="link" href="/brik-ai">About Brik AI</a>'], ['Which languages do they understand?', 'English, Hindi, Marathi, Tamil, Telugu, Kannada and Bengali, typed or spoken.'], ['Are Brik Agents available now?', 'Brik Agents are first on our roadmap and are coming to pilot sites first. Book a demo to join early access.']])}</div></section>
${explore('brik-agents')}${cta('Give your team agents that do the routine work.', 'A 45-minute demo on one live project. See an indent, a report and a reminder prepared from your own site messages.')}`;

P['brik-robotics'] = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy">
<div class="rv">${status('future')}</div><h1 class="d1 rv dl1">The future of<br>construction automation.</h1>
<p class="lead rv dl2">Brik Robotics is our long-term vision: machines on site that work from the same drawings, schedules and records your team keeps in Brikito today. It is not a product you can buy yet. We are sharing where we are heading, and we want to hear from teams who would build it with us.</p>
<div class="btns rv dl3" style="justify-content:center">${go('book-a-demo', 'Talk to us about robotics')}${go('console', 'See what’s live today', 'btn btn-s')}</div></div></div></section>
<section class="sec"><div class="wrap">${head('Why it starts with data', 'A robot on site is only as good as what it knows.', 'Before a machine can do useful work, it needs the plan, the progress and the safe zones. Brikito already captures all three.', 'center')}
${boxes([['draw', 'The latest plan', 'Brikito keeps every drawing version-controlled, with the latest revision tagged on site.'], ['dash', 'What’s already done', 'Daily reports, progress updates and photos show the real state of the work.'], ['shield', 'Where it’s safe', 'Brik Vision marks work zones, restricted areas and who is where.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('Where we are exploring', 'The jobs that are repetitive, measured and hard on people.', 'These are directions we are studying, not products or dates.')}
${boxes([['draw', 'Layout marking', 'Marking walls, openings and services on the slab straight from the latest drawing.'], ['cam', 'Progress scanning', 'Walking the floors to capture progress and compare it with the plan.'], ['truck', 'Material movement', 'Moving materials from the store to the work zone on time.'], ['layers', 'Repetitive tasks', 'Work like rebar tying and blockwork, alongside the crew.']], 'g4')}</div></section>
<section class="sec"><div class="wrap">${head('The road there', 'One step at a time.', 'Each product on the way adds what robots will need later.')}${roadmap()}</div></section>
<section class="sec dark"><div class="wrap">${head('How we’ll build it', 'People stay in charge.', '')}<div class="vals" style="grid-template-columns:repeat(3,1fr)">${[['Safety', 'Safety first.', 'Nothing runs on a live site until it is proven safe around people.'], ['Crews', 'Alongside the crew.', 'Machines take the repetitive, heavy work. Your people run the site.'], ['Control', 'A person decides.', 'Every machine works to the plan and approvals your team sets in Brikito.']].map((v, i) => `<div class="val rv dl${i}"><small>${v[0]}</small><h4>${v[1]}</h4><p>${v[2]}</p></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap narrow">${head('', 'Brik Robotics, answered.', '')}${faq([['Can I buy Brik Robotics today?', 'No. Brik Robotics is our long-term vision. What you can use today is the Brikito Console, the Brikito App, Brik AI and the products on the way.'], ['When will it be available?', 'We have not set a date. We will share progress on our Journal and LinkedIn.'], ['Can my company take part?', 'Yes. If you run sites and want to shape it, tell us about your projects through the demo form.'], ['Will robots replace site workers?', 'That is not the aim. The aim is to take repetitive, heavy and risky work off people, with your team in charge.']])}</div></section>
${explore('brik-robotics')}${cta('Build the future of construction with us.', 'Tell us about your sites. Start with Brikito today, and help shape what comes next.', ['book-a-demo', 'Talk to us'], ['console', 'Brikito Console'])}`;

P['brikito-app'] = () => `
<section class="hero"><div class="wrap"><div class="split">
<div><div class="rv">${status('live')}</div><h1 class="d1 rv dl1" style="font-size:clamp(44px,6vw,80px)">The whole site, in your pocket.</h1>
<p class="lead rv dl2">The Brikito App is the mobile app for site teams. Engineers, supervisors and contractors join with their phone number and work the way they already do: chat, voice notes and photos. Everything they send lands in the Console as a record, live.</p>
<div class="btns rv dl3">${go('book-a-demo', 'Book a demo')}<a class="btn btn-s" href="https://app.brikito.com/signup" target="_blank" rel="noopener">Sign in</a></div>
<div class="rv" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:30px">${['Join with a phone number', 'Voice notes in 7 languages', 'Same records as the Console'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div>
<div class="zoom" style="display:flex;justify-content:center">${heroPhone}</div></div></div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap">${flow([['mic', 'Voice note on site', 'Tamil · 0:21'], ['brik', 'Brik structures it', 'indent · update · attendance', 'brikn'], ['dash', 'Live in the Console', 'the office sees it now'], ['check', 'Approved from the app', 'PM · one tap', 'ok']])}</div></section>
<section class="sec"><div class="wrap">${head('What the site team does', 'Everything the site needs. Nothing it has to learn.', 'If someone can send a WhatsApp message, they can use the Brikito App.', 'center')}
${boxes([['chat', 'Project chat', 'Groups by project, block, trade or contractor, plus DMs and a private chat with Brik.', 'GROUPS · DMs · BRIK'], ['mic', 'Voice notes', 'Speak in your own native language. Brik transcribes and tags it.', 'EN · HI · MR · TA · TE · KN · BN'], ['att', 'Selfie attendance', 'Check in at site with a selfie. Labour reports build themselves.', 'CHECK-IN · DLR'], ['cam', 'Photo updates & tickets', 'Post a photo of progress or an issue. It becomes an update or a ticket.', 'UPDATE · TICKET · NCR'], ['box', 'Material indents', 'Ask for materials in chat. It becomes an indent routed for approval.', 'INDENT · APPROVAL'], ['draw', 'Latest drawings', 'Always the current revision, linked in the thread.', 'REVISIONS · IN CHAT']])}</div></section>
<section class="sec alt"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">App and Console</p><h2 class="d2 rv">The site on the app. The office on the Console.</h2><p class="lead rv">Site teams work from their phones. Managers run the project from the Console on a laptop. Both see the same people, records and approvals, live.</p><div class="btns rv">${go('console', 'See the Console', 'btn btn-s')}</div></div>
<div class="zoom">${laptop('console-home', 'Brikito Console home on a laptop, fed by the site team on the Brikito App')}</div></div></div></section>
<section class="sec"><div class="wrap">${head('Getting started', 'Your team on the app in a day.', '')}${steps([['Invite the team', 'Add people by phone number and choose their role on the project.'], ['They post as usual', 'Updates, photos and voice notes go into the project chat.'], ['Brik keeps the records', 'Messages become updates, attendance, indents and tickets.'], ['Approve on the go', 'Managers approve from the app or the Console, in one tap.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('Who it’s for', 'Made for the people on site.', '')}${boxes([['hat', 'Site engineer', 'Report the day by voice. No forms, no end-of-day Excel.'], ['users', 'Supervisor', 'Attendance, progress and issues from one phone.'], ['truck', 'Contractor', 'Indents, approvals and drawings without chasing anyone.'], ['eye', 'Project manager', 'Approvals and the day’s picture, wherever you are.']], 'g4')}</div></section>
<section class="sec"><div class="wrap narrow">${head('', 'Brikito App, answered.', '')}${faq([['Does the site team need training?', 'Very little. If they can send a WhatsApp message or a voice note, they can use the Brikito App.'], ['How do people join?', 'With their phone number. The project admin adds them and sets their role.'], ['Which languages does it support?', 'English, Hindi, Marathi, Tamil, Telugu, Kannada and Bengali, typed or spoken.'], ['How is it different from the Console?', 'The app is for the site, on a phone. The Console is for the office, on a laptop. Both share the same records. <a class="link" href="/console">About the Console</a>'], ['Where does BrikChat fit?', 'BrikChat is the project chat inside the app. <a class="link" href="/brikchat">About BrikChat</a>']])}</div></section>
${explore('brikito-app')}${cta('Put your whole site team on one app.', 'In 45 minutes we set up one live project and get your team posting from their phones the same day.')}`;

P.solutions = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy">
<p class="eyebrow rv">Solutions</p><h1 class="d1 rv dl1">Built for how your<br>projects run.</h1>
<p class="lead rv dl2">Brikito sets itself up around your role and your project. Answer a few questions when you create a project, and the Console and the app show what you need first.</p>
<div class="btns rv dl3" style="justify-content:center">${go('book-a-demo', 'Book a demo')}<a class="btn btn-s" href="#role" data-scroll="role">Find your role</a></div></div></div></section>
<section class="sec" id="role"><div class="wrap">${head('By company', 'Whoever you are on the project.', '', 'center')}
${boxes([['hat', 'Builder', 'You do the work with your own team and subcontractors. Labour, store, daily reports and bills come first.', 'LABOUR · STORE · DPR · BILLS'], ['layers', 'General contractor', 'You manage package contractors and report to the client. Submittals, transmittals and vendor scores come first.', 'SUBCONTRACTORS · SUBMITTALS'], ['eye', 'Developer & owner', 'You own the project. Progress, quality and payments, without chasing anyone.', 'PROGRESS · QUALITY · PAYMENTS']])}</div></section>
<section class="sec alt"><div class="wrap">${head('By team', 'Every team gets its own answers.', '')}
${boxes([['users', 'Project managers', 'Pending approvals, slipping activities and low stock in one place.'], ['mic', 'Site engineers & supervisors', 'Report by voice. Updates, attendance and indents build themselves.'], ['box', 'Purchase & QS', 'Indents with quantities, grades and locations, checked against stock and drafted as POs.'], ['shield', 'Safety', 'PPE and zone alerts with the camera frame, while the gap is happening.']], 'g4')}</div></section>
<section class="sec"><div class="wrap">${head('By challenge', 'Start with the problem you have today.', '')}
${pfs([['Site updates are scattered across WhatsApp.', 'Decisions, voice notes and drawings get lost in group chats.', 'The <a class="link" href="/brikito-app">Brikito App</a> puts the project chat in one place, and every message becomes a record.'], ['Reports eat the evening.', 'Engineers build the DPR in Excel after work.', '<a class="link" href="/brik-agents">Brik Agents</a> draft the daily report from what the site already posted.'], ['Materials run out without warning.', 'Cement finishes on a Friday evening and the pour stops.', 'The Stock and Indent agents warn early and get the order ready for approval.'], ['Nobody has eyes on every site.', 'Managers drive across the city to check crews and progress.', '<a class="link" href="/brikvision">Brik Vision</a> adds AI to your CCTV: headcount, deliveries and safety, on your phone.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('By project', 'Live on residential, metro and logistics projects.', 'Our pilots run on three kinds of projects today.', 'center')}
${boxes([['layers', 'Residential', 'Towers and housing: many trades, many floors, tight material planning.'], ['truck', 'Metro & infrastructure', 'Long linear sites, many contractors and strict reporting to the client.'], ['box', 'Logistics & industrial', 'Large sheds and yards with fast schedules and heavy deliveries.']])}
<div class="rv" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:36px">${['India', 'UAE', 'Singapore', 'Sri Lanka', 'In your own native language'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div></section>
${explore('')}${cta('See Brikito set up for your role.', 'A 45-minute demo on one live project, set up the way your company works.')}`;

// ---------------- shell ----------------
P.notfound = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Error 404</p><h1 class="d1 rv dl1">This page has moved off site.</h1><p class="lead rv dl2">The page you’re looking for doesn’t exist or has a new address. Try one of these instead.</p><div class="btns rv dl3" style="justify-content:center">${go('home', 'Go to the homepage')}${go('book-a-demo', 'Book a demo', 'btn btn-s')}</div></div></div></section>
${explore('')}`;
const ROUTES = ['home', 'console', 'brik-agents', 'brik-robotics', 'brikito-app', 'solutions', 'brik-ai', 'brikchat', 'brikvision', 'brikdocs', 'how-it-works', 'pricing', 'journal', 'about', 'book-a-demo', 'privacy', 'brik-ai-policy'];
const TITLES = { 'brik-ai-policy': 'Generative AI (Brik AI) · Brikito', home: 'Brikito · Intelligent construction', console: 'Brikito Console · Brikito', 'brik-ai': 'Brik AI · Brikito', brikchat: 'BrikChat · Brikito', brikvision: 'BrikVision · Brikito', brikdocs: 'BrikDocs · Brikito', 'how-it-works': 'How it works · Brikito', pricing: 'Pricing · Brikito', journal: 'Journal · Brikito', about: 'About · Brikito', 'book-a-demo': 'Book a demo · Brikito', privacy: 'Privacy policy · Brikito', 'brik-agents': 'Brik Agents · Brikito', 'brik-robotics': 'Brik Robotics · Brikito', 'brikito-app': 'Brikito App · Brikito', solutions: 'Solutions · Brikito' };
const MEGA = [['Products', [['brik-agents', 'Brik Agents', 'AI that manages construction.', 'agent'], ['brikvision', 'Brik Vision', 'AI that observes construction.', 'eye'], ['brik-robotics', 'Brik Robotics', 'The future of construction automation.', 'robot', 'Future']]], ['Platform', [['console', 'Brikito Console', 'Run every project from the office.', 'monitor'], ['brikito-app', 'Brikito App', 'The site team’s app, on their phones.', 'mobile']]]];
const nav = () => `<header class="nav"><div class="wrap in">
<a class="logo breathe" href="/" aria-label="Brikito home">${logo(28, 'black')}</a>
<nav class="links" aria-label="Main"><button type="button" data-mega="products" aria-expanded="false">Products <span aria-hidden="true" style="font-size:10px">▾</span></button><button type="button" data-mega="platform" aria-expanded="false">Platform <span aria-hidden="true" style="font-size:10px">▾</span></button><a href="/solutions">Solutions</a><a href="/pricing">Pricing</a><a href="/about">Company</a></nav>
<div class="right"><a class="signin" href="https://app.brikito.com/signup" target="_blank" rel="noopener">Sign in</a><a class="btn btn-p btn-sm" href="/book-a-demo">Book a demo</a><button class="burger" type="button" aria-label="Menu" data-burger><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B0B0F" stroke-width="1.8" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg></button></div></div>
<div class="mega" data-megapanel><div class="wrap"><div class="mega-grid">${MEGA.map(g => `<div class="mega-col" data-g="${g[0].toLowerCase()}"><p class="mega-h">${g[0]}</p>${g[1].map(x => `<a class="mega-it" href="${U(x[0])}"><span class="ico">${ic(x[3], 20)}</span><span class="mega-t"><b>${x[1]}${x[4] ? ` <em class="mega-tag">${x[4]}</em>` : ''}</b><span>${x[2]}</span></span></a>`).join('')}</div>`).join('')}<div class="mega-col mega-more" data-g="products"><p class="mega-h">Also in Brikito</p>${[['brik-ai', 'Brik AI'], ['brikchat', 'BrikChat'], ['brikdocs', 'BrikDocs'], ['how-it-works', 'How it works'], ['journal', 'Journal']].map(x => `<a href="${U(x[0])}">${x[1]}</a>`).join('')}</div></div></div></div></header>${window.__BUILD_ROUTE__ === 'book-a-demo' ? '' : `<div class="ann" role="region" aria-label="Launch offer"><script>try{if(localStorage.getItem("brikAnn1"))document.currentScript.parentNode.hidden=true}catch(e){}</script><div class="ann-in"><img class="ann-av" src="/img/brik-head-v2.webp" alt="" width="26" height="26"><p><b>Launch offer:</b> <span class="ann-long">the first 10 teams to book a demo get a 14-day free trial of Brikito.</span><span class="ann-short">first 10 teams get a 14-day free trial.</span> <a href="/book-a-demo?offer=14-day-trial">Claim your spot <span aria-hidden="true">→</span></a></p><button class="ann-x" type="button" aria-label="Dismiss offer banner" onclick="this.closest('.ann').hidden=true;try{localStorage.setItem('brikAnn1','1')}catch(e){}">✕</button></div></div>`}
<div class="sheet" data-sheet>${MEGA.map(g => `<p class="sheet-h">${g[0]}</p>${g[1].map(x => `<a href="${U(x[0])}">${x[1]}${x[4] ? ` <em class="sheet-tag">${x[4]}</em>` : ''}</a>`).join('')}`).join('')}<p class="sheet-h">Company</p><a href="/solutions">Solutions</a><a href="/pricing">Pricing</a><a href="/about">About us</a><a href="/blog">Journal</a><p class="sheet-also">Also: <a href="/brik-ai">Brik AI</a> · <a href="/brikchat">BrikChat</a> · <a href="/brikdocs">BrikDocs</a></p><div class="sheet-cta"><a class="btn btn-p" href="/book-a-demo">Book a demo</a><a class="btn btn-s" href="https://app.brikito.com/signup" target="_blank" rel="noopener">Sign in</a></div></div>`;
const footer = () => `<footer><div class="wrap"><div class="ft-top"><div class="ft-brand"><a class="ft-logo" href="/" aria-label="Brikito home"><svg width="34" height="34" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="lgft" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7B2FE0"/><stop offset=".5" stop-color="#5462F0"/><stop offset="1" stop-color="#3A8EF6"/></linearGradient></defs><path d="M25 3.5Q25 0 28.5 0L96.5 0Q100 0 100 3.5L100 71.5Q100 75 96.5 75L75 75L75 28.5Q75 25 71.5 25L25 25Z M0 28.5Q0 25 3.5 25L25 25L25 71.5Q25 75 28.5 75L75 75L75 96.5Q75 100 71.5 100L3.5 100Q0 100 0 96.5Z" fill="url(#lgft)"/></svg><span>Brikito</span></a><p class="ft-tag">The AI operating system for construction sites. Site chat, daily reports, materials and approvals in one app, in your own native language.</p><div class="ft-cta"><a class="ft-btn" href="/book-a-demo">Book a demo <span aria-hidden="true">→</span></a><a class="ft-btn2" href="mailto:hey@brikito.com"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="17" height="17"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>hey@brikito.com</a></div><div class="ft-soc"><a href="https://www.youtube.com/@Brikitoai" target="_blank" rel="noopener" aria-label="Brikito on YouTube"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg></a><a href="https://www.instagram.com/brikitoai/" target="_blank" rel="noopener" aria-label="Brikito on Instagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z"/><path d="M17.5 6.5h.01"/></svg></a><a href="https://www.linkedin.com/company/brikito" target="_blank" rel="noopener" aria-label="Brikito on LinkedIn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a><a href="https://www.facebook.com/brikitoai" target="_blank" rel="noopener" aria-label="Brikito on Facebook"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a></div></div><div class="cols"><div><h5>Products</h5><a href="/brik-agents">Brik Agents</a><a href="/brikvision">Brik Vision</a><a href="/brik-robotics">Brik Robotics</a><a href="/brik-ai">Brik AI</a><a href="/brikchat">BrikChat</a><a href="/brikdocs">BrikDocs</a></div><div><h5>Platform</h5><a href="/console">Brikito Console</a><a href="/brikito-app">Brikito App</a><a href="/pricing">Pricing</a></div><div><h5>Free tools</h5><a href="/delay-cost-calculator">Delay cost calculator</a><a href="/free-tools#dpr-kit">DPR template</a><a href="/free-tools#material-tracker">Material &amp; BOQ tracker</a><a href="/cement-steel-calculator">Cement &amp; steel calculator</a><a href="/free-tools">All free tools</a></div><div><h5>Company</h5><a href="/about">About us</a><a href="/solutions">Solutions</a><a href="/how-it-works">How it works</a><a href="/blog">Journal</a></div><div><h5>Get started</h5><a href="/book-a-demo">Talk to our team</a><a href="/book-a-demo?offer=14-day-trial">14-day free trial</a></div></div></div><div class="ft-trust"><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>Data hosted in India</span><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>Nothing sent without your approval</span><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>Works in your own native language</span><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>Serving India, UAE, Singapore and Sri Lanka</span></div><div class="bottom"><span>© 2026 Brikito. All rights reserved.</span><span class="ft-legal"><a href="/privacy">Privacy policy</a><a href="/brik-ai-policy">Generative AI (Brik AI)</a></span></div></div></footer>`;

let current = null;
function render(route) {
  const app = document.getElementById('app');
  app.innerHTML = P[route]() + footer();
  const h = app.querySelector('.hero'); if (h && !h.querySelector('.aurora')) h.insertAdjacentHTML('afterbegin', '<div class="aurora" aria-hidden="true"></div>');
  document.title = TITLES[route];
  document.querySelectorAll('.nav .links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === U(route)));
  window.scrollTo(0, 0);
  wire(app);
}
function routeFromHash() { const h = (location.hash || '').replace('#', ''); return ROUTES.includes(h) ? h : 'home'; }
function navigate() {
  const r = routeFromHash(); if (r === current) return;
  closeMenus();
  const first = current === null; current = r;
  const bar = document.querySelector('.progress');
  if (!first && bar) { bar.style.opacity = 1; bar.style.width = '70%'; }
  const done = () => { if (bar) { bar.style.width = '100%'; setTimeout(() => { bar.style.opacity = 0; bar.style.width = 0; }, 300); } };
  if (!first && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(() => render(r)).finished.then(done, done);
  } else {
    render(r);
    if (!first) { const app = document.getElementById('app'); app.classList.remove('fallback-in'); void app.offsetWidth; app.classList.add('fallback-in'); }
    done();
  }
}
function closeMenus() {
  const mp = document.querySelector('[data-megapanel]'); mp && mp.classList.remove('open');
  document.querySelectorAll('[data-mega]').forEach(b => b.setAttribute('aria-expanded', 'false'));
  const sh = document.querySelector('[data-sheet]'); sh && sh.classList.remove('open');
}

// ---------------- interactions ----------------
let io;
function wire(root) {
  // homepage hero: full-width site scene. Questions pile up (chaos), Brikito switches on and answers them,
  // then workers keep asking through a working day that ends with the 6 PM site report.
  root.querySelectorAll('[data-site3d]').forEach(el => {
    const box = el.querySelector('.k3-box');
    const wrapEl = el.parentNode;
    const mob = wrapEl.querySelector('.k3m');
    const fit = () => {
      const W = el.clientWidth, small = W < 760;
      const s = small ? Math.max(W / 1800, 0.5) : Math.max(W / 1800, Math.min(W / 1500, 1));
      box.style.transform = `translateX(${(W - 1800 * s) / 2}px) scale(${s})`;
      box.style.setProperty('--inv', Math.min(1.5, Math.max(1, 0.9 / s)).toFixed(3));
      el.style.height = Math.round(660 * s) + 'px';
      el.classList.toggle('k3-small', small);
    };
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(el); else addEventListener('resize', fit);

    const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const qHtml = (q, wait) => `<div class="k3b k3q${wait ? ' k3wait' : ''}"><span class="k3qi">?</span><b>${esc(q)}</b></div>`;
    const aHtml = a => `<div class="k3b k3a"><img src="/favicon.svg" alt="" width="22" height="22"><span><b>${esc(a)}</b><small>Answered in Brikito</small></span></div>`;
    const slots = [...el.querySelectorAll('.k3slot')];
    const counts = [...wrapEl.querySelectorAll('[data-k3count]')];
    const title = el.querySelector('[data-k3title]');
    const clockEl = el.querySelector('[data-k3clock]');
    const list = el.querySelector('[data-k3list]');
    const dusk = el.querySelector('.k3dusk');
    const mslot = mob && mob.querySelector('.k3m-slot');
    const order = [0, 3, 2, 1, 6, 8, 4, 7, 5];
    const DAY = 45000;
    let oi = 0, qi = 0, cnt = 0, seen = false, paused = false, phase = 'idle', dayMs = 0, dayNo = 0;

    const clock = () => { const m = 480 + Math.min(600, Math.floor(dayMs / DAY * 600)); const h = Math.floor(m / 60), mm = m % 60; return `${h > 12 ? h - 12 : h}:${String(mm).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; };
    const setCount = v => { cnt = v; counts.forEach(c => { c.textContent = cnt; }); };
    const push = (text, sub, special) => {
      if (!list) return;
      const li = document.createElement('li');
      if (special) li.className = 'k3rep';
      li.innerHTML = special ? `<img src="/img/brik-head-v2.webp" alt="" width="28" height="28"><span><b>${esc(text)}</b><small>${esc(sub)}</small></span>` : `<span class="k3li">${ic3.check}</span><span><b>${esc(text)}</b><small>${esc(sub)}</small></span>`;
      list.prepend(li);
      while (list.children.length > 4) list.lastChild.remove();
    };
    const nextPair = () => S3_QA[qi++ % S3_QA.length];
    const ask = (w, pair, wait) => {
      const slot = slots[w]; if (!slot) return null;
      const id = String(++oi); slot.dataset.id = id; slot.innerHTML = qHtml(pair[0], wait);
      if (mslot) mslot.innerHTML = qHtml(pair[0], wait);
      return id;
    };
    const answer = (w, pair, id) => {
      const slot = slots[w]; if (!slot || slot.dataset.id !== id) return;
      slot.innerHTML = aHtml(pair[1]);
      if (mslot) mslot.innerHTML = aHtml(pair[1]);
      setCount(cnt + 1);
      push(pair[1], `${S3_ROLE[w]} asked · ${clock()}`);
      setTimeout(() => { if (slot.dataset.id === id && slot.firstChild) slot.firstChild.classList.add('k3out'); }, 3000);
      setTimeout(() => { if (slot.dataset.id === id) slot.innerHTML = ''; }, 3450);
    };
    const askAnswer = w => { const pair = nextPair(); const id = ask(w, pair); if (id) setTimeout(() => answer(w, pair, id), 1800); };
    const next = () => {
      if (paused || !seen || document.hidden || phase !== 'on') return;
      for (let k = 0; k < order.length; k++) { const w = order[oi % order.length]; if (!slots[w].innerHTML) { askAnswer(w); return; } oi++; }
    };
    // tap or hover a worker to hear their question
    el.querySelectorAll('.k3w').forEach(wk => {
      const w = +wk.dataset.w, hit = wk.querySelector('.k3hit');
      const go = () => { if (phase === 'on' && !slots[w].innerHTML) askAnswer(w); };
      hit.addEventListener('click', go);
      hit.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') go(); });
    });
    // working day clock, 6 PM site report
    setInterval(() => {
      if (paused || !seen || phase === 'idle' || phase === 'chaos') return;
      dayMs += 500;
      if (dayMs >= DAY) {
        dayMs = 0; dayNo++;
        push('Today’s site report is ready', 'Brik AI · sent to the office at 6:00 PM', true);
        if (title) { title.textContent = 'Daily report sent at 6 PM'; setTimeout(() => { title.textContent = 'Every site question, answered'; }, 4000); }
        setTimeout(() => setCount(0), 4000);
      }
      if (clockEl) clockEl.textContent = clock();
      if (dusk) { const f = dayMs / DAY; dusk.style.opacity = f > 0.55 ? ((f - 0.55) / 0.45 * 0.6).toFixed(3) : '0'; }
    }, 500);

    const chaos = () => {
      phase = 'chaos';
      el.classList.add('k3-chaos');
      const pend = [];
      [0, 3, 2, 1, 6].forEach((w, i) => setTimeout(() => {
        const pair = nextPair(); const id = ask(w, pair, true); pend.push([w, pair, id]);
        if (mslot) mslot.innerHTML = qHtml(`${i + 1} question${i ? 's' : ''} waiting: ${pair[0]}`, true);
      }, i * 650));
      setTimeout(() => {
        el.classList.remove('k3-chaos'); el.classList.add('k3-on', 'k3-day');
        if (title) title.textContent = 'Brikito is on. Answering…';
        pend.forEach((p, j) => setTimeout(() => answer(p[0], p[1], p[2]), 500 + j * 550));
        setTimeout(() => { if (title) title.textContent = 'Every site question, answered'; phase = 'on'; next(); setInterval(next, 3200); }, 500 + pend.length * 550 + 2400);
      }, 4600);
    };
    const begin = () => {
      el.classList.remove('k3-wait'); el.classList.add('play');
      setTimeout(chaos, 3400);
    };
    const pb = el.querySelector('.k3pause');
    if (pb) pb.addEventListener('click', () => {
      paused = !paused;
      el.classList.toggle('k3-paused', paused);
      pb.setAttribute('aria-pressed', paused);
      pb.setAttribute('aria-label', paused ? 'Play the site animation' : 'Pause the site animation');
      pb.innerHTML = (paused ? ic3.play : ic3.pause) + `<span>${paused ? 'Play' : 'Pause'}</span>`;
    });
    const ab = wrapEl.querySelector('.k3ask');
    if (ab) ab.addEventListener('click', () => { const l = document.querySelector('.bc-launch'); if (l) l.click(); else location.href = '/brik-ai'; });

    if (!('IntersectionObserver' in window)) { seen = true; begin(); return; }
    let started = false;
    new IntersectionObserver(es => {
      seen = es.some(e => e.isIntersecting);
      if (seen && !started) { started = true; begin(); }
    }, { threshold: .2 }).observe(el);
  });
  // homepage headline: a new line every 3 seconds (first line stays in the page for Google)
  root.querySelectorAll('[data-rotate]').forEach(h => {
    const lines = [
      ['AI construction management', 'software for site teams.'],
      ['Intelligent construction,', 'without changing the site habits.'],
      ['Building the world’s simplest', 'construction management tool.'],
      ['Run every construction project', 'professionally.'],
      ['The all-in-one construction', 'management app.'],
    ];
    const inner = h.querySelector('.hr-in'); if (!inner || h.dataset.rot) return; h.dataset.rot = '1';
    const html = l => l[0] + '<br><span class="gt">' + l[1] + '</span>';
    const fit = () => { // reserve the tallest line's height so the page never jumps
      const probe = h.cloneNode(false); probe.removeAttribute('data-rotate');
      probe.style.cssText = 'position:absolute;visibility:hidden;left:0;right:0;min-height:0';
      h.parentNode.appendChild(probe); probe.style.width = h.offsetWidth + 'px';
      let max = 0; lines.forEach(l => { probe.innerHTML = '<span class="hr-in">' + html(l) + '</span>'; max = Math.max(max, probe.offsetHeight); });
      probe.remove(); h.style.minHeight = max + 'px';
    };
    fit(); addEventListener('resize', fit);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // typewriter: hold the line, delete it, type the next one with a blinking cursor
    const caret = '<i class="hr-caret" aria-hidden="true"></i>';
    const show = (l, k) => {
      const a = l[0], b = l[1];
      if (k <= a.length) return a.slice(0, k) + caret + '<br><span class="gt">&nbsp;</span>';
      return a + '<br><span class="gt">' + b.slice(0, k - a.length) + '</span>' + caret;
    };
    let i = 0, k = lines[0][0].length + lines[0][1].length, mode = 'hold', wait = 2200;
    h.setAttribute('aria-label', lines.map(l => l[0] + ' ' + l[1]).join(' · '));
    inner.innerHTML = show(lines[0], k);
    const tick = () => {
      if (document.hidden) return setTimeout(tick, 500);
      const l = lines[i], total = l[0].length + l[1].length;
      if (mode === 'hold') { mode = 'del'; return setTimeout(tick, wait); }
      if (mode === 'del') {
        k = Math.max(0, k - 2); inner.innerHTML = show(l, k);
        if (k === 0) { i = (i + 1) % lines.length; mode = 'type'; return setTimeout(tick, 250); }
        return setTimeout(tick, 18);
      }
      k++; inner.innerHTML = show(lines[i], k);
      if (k >= total) { mode = 'hold'; wait = 2000; return setTimeout(tick, 60); }
      return setTimeout(tick, 38 + Math.random() * 30);
    };
    setTimeout(tick, 400);
  });
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  root.querySelectorAll('.rv,.zoom').forEach(el => io.observe(el));
  // statement word reveal
  root.querySelectorAll('[data-statement]').forEach(el => { el.innerHTML = el.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' '); });
  // swipe galleries with arrow buttons
  root.querySelectorAll('[data-gal]').forEach(g => {
    const row = g.querySelector('.gal-row'), prev = g.querySelector('[data-gp="-1"]'), next = g.querySelector('[data-gp="1"]');
    const upd = () => { const max = row.scrollWidth - row.clientWidth - 2; prev.disabled = row.scrollLeft <= 2; next.disabled = row.scrollLeft >= max; };
    [prev, next].forEach(b => b.addEventListener('click', () => { const c = row.firstElementChild; const w = c ? c.getBoundingClientRect().width + 16 : 300; row.scrollBy({ left: +b.dataset.gp * w * (innerWidth > 720 ? 2 : 1), behavior: 'smooth' }); }));
    row.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  });
  // tabs
  root.querySelectorAll('[data-tabs] button').forEach(b => b.addEventListener('click', () => {
    root.querySelectorAll('[data-tabs] button').forEach(x => x.classList.toggle('on', x === b));
    root.querySelector('#tabpanel').innerHTML = tabPanel(+b.dataset.i);
  }));
  // in-page scroll buttons
  root.querySelectorAll('[data-scroll]').forEach(b => b.addEventListener('click', () => { const t = document.getElementById(b.dataset.scroll); t && window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); }));
  // journal filters
  const posts = root.querySelector('[data-posts]');
  if (posts) {
    let cat = 'All stories', q = '';
    const PER = 9, pager = root.querySelector('[data-pager]');
    let page = Math.max(1, parseInt(new URLSearchParams(location.search).get('page'), 10) || 1);
    const go = (n, scroll) => { page = n; apply(); if (scroll) { const t = root.querySelector('[data-filters]'); t && window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); } };
    const apply = () => {
      const all = [...posts.querySelectorAll('.post')];
      const hits = all.filter(p => (cat === 'All stories' || p.dataset.cat === cat) && (!q || p.dataset.t.includes(q)));
      const pages = Math.max(1, Math.ceil(hits.length / PER)); if (page > pages) page = pages;
      const shown = new Set(hits.slice((page - 1) * PER, page * PER));
      all.forEach(p => { const ok = shown.has(p); p.style.display = ok ? '' : 'none'; if (ok) p.classList.add('in'); });
      root.querySelector('[data-empty]').style.display = hits.length ? 'none' : 'block';
      if (pager) {
        const btn = (n, label, extra) => `<button type="button" data-pg="${n}"${extra || ''}>${label}</button>`;
        let h = '';
        if (pages > 1) {
          h += btn(page - 1, '‹ Prev', page === 1 ? ' disabled aria-disabled="true"' : '');
          for (let i = 1; i <= pages; i++) h += btn(i, i, i === page ? ' class="on" aria-current="page"' : ' aria-label="Page ' + i + '"');
          h += btn(page + 1, 'Next ›', page === pages ? ' disabled aria-disabled="true"' : '');
        }
        pager.innerHTML = h; pager.style.display = pages > 1 ? '' : 'none';
      }
      try { const u = new URL(location.href); if (page > 1) u.searchParams.set('page', page); else u.searchParams.delete('page'); history.replaceState(history.state, '', u); } catch (e) {}
    };
    pager && pager.addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if (b && !b.disabled) go(+b.dataset.pg, true); });
    apply();
    root.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { cat = b.dataset.f; page = 1; root.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b)); apply(); }));
    root.querySelector('[data-q]').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); page = 1; apply(); });
  }
  // form: the live demo-request form, saved to the "Brikito – Demo Requests" Google Sheet
  const form = root.querySelector('#demoRequestForm');
  if (form) {
    const $ = id => form.querySelector('#' + id), msg = $('formMessage');
    const sync = (sel, field, input) => () => { const o = $(sel).value === 'Other'; $(field).hidden = !o; $(input).required = o; if (!o) $(input).value = ''; };
    const syncRole = sync('role', 'otherRoleField', 'otherRole'), syncRegion = sync('region', 'otherRegionField', 'otherRegion');
    $('role').addEventListener('change', syncRole); $('region').addEventListener('change', syncRegion); syncRole(); syncRegion();
    const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxxAiBit98TmUJIy03P_ACF01zgZFdtxMUm5bkmi3zpIEyyrWDuqpKLVZmYCkmEvUzf/exec';
    // Make.com webhook: emails the lead (from marketing@brikito.com) a link to book a demo slot with the founder
    const EMAIL_HOOK = 'https://hook.eu1.make.com/5ufcglvwejagmc155utbvwlkfb7u2dc6';
    const btn = form.querySelector('button[type="submit"]'), label = btn.innerHTML;
    let started = false;
    form.addEventListener('focusin', () => { if (started) return; started = true; try { if (window.gtag) gtag('event', 'form_start', { form: 'book_a_demo' }); } catch (x) {} });
    if ($('challenge').value) $('moreDetails').open = true;
    const em = $('workEmail'), wa = $('whatsapp'), hint = $('contactHint');
    const waOk = v => { const d = v.replace(/[^0-9]/g, ''); return d.length >= 8 && d.length <= 15; };
    [em, wa].forEach(i => i.addEventListener('input', () => { hint.classList.remove('bad'); em.setCustomValidity(''); wa.setCustomValidity(''); }));
    form.addEventListener('submit', e => {
      e.preventDefault();
      em.setCustomValidity(''); wa.setCustomValidity('');
      const ev = em.value.trim(), wv = wa.value.trim();
      if (!ev && !wv) { hint.classList.add('bad'); em.setCustomValidity('Add an email or a WhatsApp number.'); }
      else if (ev && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ev)) em.setCustomValidity('Please check this email address.');
      else if (wv && !waOk(wv)) wa.setCustomValidity('Please enter the number with its country code, e.g. +91 98765 43210.');
      if (!form.reportValidity()) return;
      const data = new URLSearchParams(new FormData(form)); data.append('page', location.href);
      btn.disabled = true; btn.textContent = 'Sending…'; msg.className = 'full form-msg';
      const sendMail = !!ev && !data.get('website');
      if (sendMail) fetch(EMAIL_HOOK, { method: 'POST', mode: 'no-cors', keepalive: true, body: new URLSearchParams(data) }).catch(() => {});
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: data })
        .then(() => {
          form.reset(); syncRole(); syncRegion(); started = false;
          msg.textContent = sendMail ? 'Thanks! Check your inbox: we have emailed you a link to book a demo slot with our founder.' : 'Thanks! Your demo request has been received. Our team will contact you within one working day.'; msg.className = 'full form-msg ok';
          if (window.gtag) gtag('event', 'generate_lead', { form: 'book_a_demo' });
          if (window.fbq) fbq('track', 'Lead');
        })
        .catch(() => { msg.textContent = 'Sorry, something went wrong. Please try again, or email us at marketing@brikito.com.'; msg.className = 'full form-msg bad'; })
        .finally(() => { btn.disabled = false; btn.innerHTML = label; });
    });
  }
  onScroll();
}
let ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY, vh = innerHeight;
  document.querySelectorAll('[data-statement]').forEach(el => {
    const r = el.getBoundingClientRect(); const ws = el.querySelectorAll('.w');
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    const n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n));
  });
  // pinned phone story: the step nearest the reading line drives the phone screen
  const sto = document.querySelector('[data-story]');
  if (sto) {
    const steps = sto.querySelectorAll('.sstep'), line = vh * (innerWidth > 980 ? 0.55 : 0.82); let a = 0;
    steps.forEach((s, i) => { if (s.getBoundingClientRect().top < line) a = i; });
    if (sto.dataset.a !== String(a)) {
      sto.dataset.a = a;
      steps.forEach((s, i) => s.classList.toggle('on', i === a));
      sto.querySelectorAll('.sscreen').forEach((s, i) => s.classList.toggle('on', i === a));
      sto.querySelectorAll('.sdots i').forEach((s, i) => s.classList.toggle('on', i === a));
    }
  }
  // phones: "Book a demo" bar after the first screen, hidden over the footer
  const mb = document.querySelector('.mdemo');
  if (mb) { const f = document.querySelector('footer'); const ft = f ? f.getBoundingClientRect().top : 1e9; mb.classList.toggle('show', y > vh * 0.9 && ft > vh); }
  const st = document.getElementById('stage');
  if (st) { const r = st.getBoundingClientRect(); const k = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / vh)); st.querySelectorAll('[data-par]').forEach(el => { const f = +el.dataset.par; el.style.transform = (f === 0 ? 'translateX(-50%) ' : '') + `translateY(${(f * k).toFixed(1)}px)`; }); }
  document.querySelectorAll('[data-count]').forEach(el => {
    if (el.dataset.done || el.getBoundingClientRect().top > vh * 0.9) return; el.dataset.done = 1;
    const raw = el.dataset.count, mm = raw.match(/^(\d+)(.*)$/); if (!mm) return;
    const target = +mm[1], suf = mm[2], t0 = performance.now();
    const step = t => { const u = Math.min(1, (t - t0) / 1200), e = 1 - Math.pow(1 - u, 3); el.textContent = Math.round(target * e) + suf; if (u < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);

const BUILD = window.__BUILD_ROUTE__;
if (BUILD) {
  // build mode: render one page so tools/build-pages.py can save it as HTML
  document.getElementById('shell').innerHTML = nav();
  const app = document.getElementById('app');
  app.innerHTML = P[BUILD]() + footer();
  const h = app.querySelector('.hero'); if (h && !h.querySelector('.aurora')) h.insertAdjacentHTML('afterbegin', '<div class="aurora" aria-hidden="true"></div>');
  document.querySelectorAll('.nav .links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === U(BUILD)));
  window.__BUILT__ = true;
  return;
}
// live pages: the HTML is already there; add tracking and interactions
try { const p = location.pathname; if (/\.html$/.test(p)) history.replaceState(null, '', p.replace(/\/index\.html$/, '/').replace(/\.html$/, '') + location.search + location.hash); } catch (e) {}
if (!document.querySelector('script[data-tracking]')) { const t = document.createElement('script'); t.src = '/components/tracking.js'; t.dataset.tracking = '1'; document.head.appendChild(t); }
if (!document.querySelector('script[data-brikchat]')) { const c = document.createElement('script'); c.src = '/assets/brik-chat.js?v=20261111h'; c.defer = true; c.dataset.brikchat = '1'; document.head.appendChild(c); }
if (!document.querySelector('script[data-exitoffer]')) { const x = document.createElement('script'); x.src = '/assets/exit-offer.js?v=20261111h'; x.defer = true; x.dataset.exitoffer = '1'; document.head.appendChild(x); }
if (!document.querySelector('script[data-newsletter]')) { const n = document.createElement('script'); n.src = '/assets/newsletter.js?v=20261111e'; n.defer = true; n.dataset.newsletter = '1'; document.head.appendChild(n); }
if (!document.querySelector('script[data-enquire]')) { const q = document.createElement('script'); q.src = '/assets/enquire.js?v=20261116a'; q.defer = true; q.dataset.enquire = '1'; document.head.appendChild(q); }
if (document.querySelector('[data-dpr-kit],[data-material-kit]') && !document.querySelector('script[data-dprkit]')) { const k = document.createElement('script'); k.src = '/assets/dpr-kit.js?v=20261111e'; k.defer = true; k.dataset.dprkit = '1'; document.head.appendChild(k); }

document.addEventListener('click', e => {
  const m = e.target.closest('[data-mega]');
  if (m) { const p = document.querySelector('[data-megapanel]'); const o = m.getAttribute('aria-expanded') !== 'true'; p.dataset.show = m.dataset.mega || 'products'; document.querySelectorAll('[data-mega]').forEach(b => b.setAttribute('aria-expanded', String(o && b === m))); p.classList.toggle('open', o); return; }
  const b = e.target.closest('[data-burger]'); if (b) { document.querySelector('[data-sheet]').classList.toggle('open'); return; }
  if (!e.target.closest('[data-megapanel]')) closeMenus();
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenus(); });

document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="/"]'); if (!a || e.metaKey || e.ctrlKey || a.target) return;
  const bar = document.querySelector('.progress'); if (bar) { bar.style.opacity = 1; bar.style.width = '70%'; }
});
addEventListener('pageshow', () => { const bar = document.querySelector('.progress'); if (bar) { bar.style.opacity = 0; bar.style.width = 0; } });
if (!/book-a-demo/.test(location.pathname) && !document.querySelector('.mdemo')) {
  const mb = document.createElement('a'); mb.className = 'mdemo'; mb.href = '/book-a-demo?utm_source=mobile-bar&utm_medium=sticky';
  mb.innerHTML = '<span><b>Book a demo</b><small>14-day free trial for the first 10 teams</small></span><i aria-hidden="true">→</i>';
  document.body.appendChild(mb);
}
wire(document.getElementById('app') || document.body);

})();
