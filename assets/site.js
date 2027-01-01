/* Brikito website: design + interactions. Built by tools/patch-redesign.py */
(function () {
// ---------------- helpers ----------------
const BACK = 'M25 0L37.24 0A91.35 91.35 0 0 1 100 25L100 75L75 75L75 25L25 25Z';
const FRONT = 'M75 100L62.76 100A91.35 91.35 0 0 1 0 75L0 25L25 25L25 75L75 75Z';
let gid = 0;
const U = r => r === 'home' ? '/' : r === 'journal' ? '/blog' : '/' + r;
const logo = (s = 24, mode = 'grad') => {
  if (mode === 'black') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${BACK} ${FRONT}" fill="#00081A"/></svg>`;
  if (mode === 'white') return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="${BACK} ${FRONT}" fill="#fff"/></svg>`;
  const id = 'lg' + (++gid);
  return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1154BA"/><stop offset="1" stop-color="#031A40"/></linearGradient></defs><path d="${BACK} ${FRONT}" fill="url(#${id})"/></svg>`;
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
  agents: '<span class="chip"><span class="dot live"></span>Live now</span>',
  future: '<span class="chip"><span class="dot road"></span>Future roadmap</span>',
  vision: '<span class="chip"><span class="dot dev"></span>In development</span>',
})[s];
const head = (eyebrow, title, lead, cls = '') => `<div class="secthead ${cls} rv">${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h2 class="d2">${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const faq = items => `<div class="faq rv">${items.map(([q, a]) => `<details><summary>${q}</summary><div class="ans">${a}</div></details>`).join('')}</div>`;
const boxes = (items, cols = 'g3') => `<div class="${cols}">${items.map((it, i) => `<div class="box rv dl${i % 3}"><span class="ico">${ic(it[0])}</span><h3>${it[1]}</h3><p>${it[2]}</p>${it[3] ? `<div class="chips">${it[3].split('·').map(x => `<span>${x.trim()}</span>`).join('')}</div>` : ''}</div>`).join('')}</div>`;
const pfs = items => items.map(([p, pd, f]) => `<div class="pf rv"><div class="p"><small>The problem</small><h4>${p}</h4><p>${pd}</p></div><div class="f"><small>With Brikito</small><p style="color:#2B2B31">${f}</p></div></div>`).join('');
const steps = items => `<div class="steps">${items.map((s, i) => `<div class="step rv dl${i % 3}"><b>0${i + 1}</b><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div>`;
const cta = (title, lead, b1 = ['book-a-demo', 'Book a demo'], b2 = ['pricing', 'See pricing']) => `<section class="sec dark"><div class="wrap center"><div class="rv" style="display:flex;justify-content:center;margin-bottom:30px">${logo(56, 'grad')}</div><h2 class="d2 rv">${title}</h2><p class="lead rv">${lead}</p><div class="btns rv">${go(b1[0], b1[1])}${go(b2[0], b2[1], 'btn btn-s')}</div></div></section>`;
const explore = except => {
  const all = [['brik-agents', 'Brik Agents', 'Intelligence that manages your teams, coordinates your contractors and keeps your clients informed.', 'agent'], ['brikvision', 'Brik Vision', 'Site intelligence designed to observe, measure and report what is happening on the ground.', 'eye'], ['brik-robotics', 'Brik Robotics', 'Intelligent machines that bring construction management into the physical world.', 'robot'], ['console', 'Brikito Console', 'Your construction. In command.', 'monitor'], ['brikito-app', 'Brikito App', 'Construction management. As simple as a conversation.', 'mobile']].filter(x => x[0] !== except).slice(0, 3);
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
const STACK = [['agent', 'Brik Agents', 'Your project agents'], ['chat', 'Site chat', 'In the Brikito App'], ['doc', 'Reports', 'One tap each'], ['eye', 'Brik Vision', 'In development'], ['mail', 'BrikMail', 'Project mailbox'], ['robot', 'Brik Robotics', 'Future roadmap', 'future']];
const stack = () => `<div class="stack rv"><div class="stop">${STACK.map(p => `<div class="sapp ${p[3] || ''}"><span class="ico">${ic(p[0], 20)}</span><b>${p[1]}</b><small>${p[2]}</small></div>`).join('')}</div>
<div class="sbase"><span class="sb-l">${logo(30, 'grad')}<span><b>Brikito Console</b><small>The base platform · one login · every project</small></span></span><span class="sb-r">${['Projects', 'Teams & roles', 'Approvals', 'Records', 'Subcontractors', 'Client'].map(x => `<i>${x}</i>`).join('')}</span></div>
<div class="sground"><span>Your projects</span><span>Your team</span><span>Your subcontractors</span><span>Your clients</span></div></div>`;


// Pinned phone story (home): the phone stays put while the steps scroll past
const STEPS = [
  ['01 · 9:18 am', 'It starts with a voice note.', 'A contractor asks for cement in Tamil. No forms.'],
  ['02 · 9:18 am', 'Brik understands it.', 'Brik reads it and checks stock.'],
  ['03 · 9:19 am', 'The indent writes itself.', 'The indent is drafted for the PM.'],
  ['04 · 9:21 am', 'Approved in one tap.', 'The PM approves from her phone.'],
  ['05 · 9:21 am', 'Everyone sees it, live.', 'Stock, dashboard and reports update.'],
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
  ['Where is yesterday’s site photo?', 'Floor 5 thread · site chat'],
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

  const fig = (w, i) => `<div class="k3w" style="left:${w[0] + 300}px;top:${w[3]}px;--bx:${w[1] - w[0]}px;--cx:${w[2] - w[0]}px;--dur:${w[4]}s;animation-delay:${w[5]}s" data-w="${i}"><button type="button" class="k3hit" aria-label="${S3_ROLE[i]}: see their site question"></button><div class="k3wi" style="--dl:${(3.2 + i * 0.1).toFixed(1)}s"><svg class="k3fig" width="17" height="31" viewBox="0 0 14 26" aria-hidden="true"><ellipse cx="7" cy="25" rx="5.5" ry="1.2" fill="rgba(0,8,26,.22)"/><path d="M5.3 24.4L5.6 16.6M8.7 24.4L8.4 16.6" stroke="#30343f" stroke-width="2.2" stroke-linecap="round"/><path d="M3.2 10.6L2.4 15.6M10.8 10.6L11.6 15.6" stroke="#c68a60" stroke-width="1.5" stroke-linecap="round"/><rect x="3.3" y="9" width="7.4" height="8.4" rx="2" fill="${w[6]}"/><rect x="3.3" y="12.5" width="7.4" height="1.1" fill="#fff6d6"/><rect x="3.3" y="14.9" width="7.4" height="1" fill="#fff6d6"/><circle cx="7" cy="6.5" r="2.6" fill="#c68a60"/><path d="M4 6.1Q4 2.5 7 2.5Q10 2.5 10 6.1Z" fill="${w[7]}"/><path d="M3.3 6.1H10.7" stroke="${w[7]}" stroke-width="1.1" stroke-linecap="round"/></svg></div><div class="k3slot"></div></div>`;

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
<div class="k3ping" style="left:1190px;top:300px;--pd:.9s"><span class="k3pi">${ic3.chat}</span><span><b>47 unread</b><small>Site group chat</small></span></div>
<div class="k3ping" style="left:1215px;top:470px;--pd:1.6s"><span class="k3pi">${ic3.file}</span><span><b>BOQ_final_v12.xlsx</b><small>Which one is latest?</small></span></div>
<div class="k3card"><img src="/img/brik-head-v2.webp" alt="" width="40" height="40"><span><b data-k3title>Brikito is on</b><small><span data-k3count>0</span> site questions answered today</small></span></div>
<div class="k3panel" aria-hidden="true"><div class="k3ph"><img src="/favicon.svg" alt="" width="26" height="26"><span><b>Brikito</b><small>Skyline Site · Site Team</small></span><em data-k3clock>8:00 AM</em></div><ul data-k3list></ul></div>
</div><button type="button" class="k3pause" aria-pressed="false" aria-label="Pause the site animation">${ic3.pause}<span>Pause</span></button></div><div class="k3m" aria-live="polite"><div class="k3m-slot"></div><p><span data-k3count>0</span> site questions answered today in Brikito</p></div>
<div class="k3cta"><button type="button" class="btn btn-s k3ask">Got a site question? Ask Brik <span aria-hidden="true">→</span></button><p class="k3proof">Live on 3 pilot projects: residential, metro and logistics. At <b>Gofar Group</b>, the day’s indents are approved in Brikito.</p></div>`;
}

// ---------------- pages ----------------
const P = {};

const BRIKFACE = '<img src="/img/brik-head-v2.webp" alt="" width="34" height="34">';
const apMe = (t, time) => `<div class="ap-me" data-t><div>${t}<small>${time}</small></div></div>`;
const apBrik = (html, time) => `<div class="ap-br" data-t data-brik><span class="ap-face">${BRIKFACE}</span><div class="ap-bt">${html}${time ? `<div class="ap-meta">${time}<i>⧉</i><i>👍︎</i><i>👎︎</i></div>` : ''}</div></div>`;
const apOther = (ini, col, who, t, time) => `<div class="ap-ot" data-t><span class="ap-ini" style="background:${col}">${ini}</span><div><small><b>${who}</b> · ${time}</small><div class="ap-ob">${t}</div></div></div>`;
const apPill = t => `<div class="ap-pill" data-t>${t}</div>`;
const apTable = (title, tag, head, rows, kv, acts) => `<div class="ap-card"><div class="ap-ch"><b>${title}</b> <span>${tag}</span></div>${head ? `<div class="ap-tr ap-th">${head.map(h => `<span>${h}</span>`).join('')}</div>` + rows.map(r => `<div class="ap-tr">${r.map(c => `<span>${c}</span>`).join('')}</div>`).join('') : ''}${kv.map(k => `<div class="ap-kv"><span>${k[0]}</span><b>${k[1]}</b></div>`).join('')}${acts ? `<div class="ap-acts"><i class="pr">${acts[0]}</i>${acts[1] ? `<i>${acts[1]}</i>` : ''}</div>` : ''}</div>`;
const apChips = c => `<div class="ap-chips" data-t>${c.map(x => `<button type="button" data-try="${x}">${x}</button>`).join('')}</div>`;
const appPhone = (head, body, hint = 'Ask Brik') => `<div class="phone ap"><div class="island"></div><div class="scr">
<div class="sbar"><span>9:41</span><span class="sb-ic"><svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg><svg width="24" height="11" viewBox="0 0 24 11"><rect x=".5" y=".5" width="20" height="10" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="15" height="7" rx="1.6"/></svg></span></div>
<div class="ap-head"><span class="ap-back">‹</span>${head}<span class="ap-dots3">⋮</span></div>
<div class="ap-chat">${body}<div class="ap-typing" aria-hidden="true"><span class="ap-face">${BRIKFACE}</span><div class="ap-tdots"><i></i><i></i><i></i></div></div></div>
<div class="ap-comp"><span class="ap-plus">+</span><span class="ap-in">${hint}</span><span class="ap-mic">${ic('mic', 15, '#fff', 2)}</span></div></div></div>`;
const brikHead = `<span class="ap-face big">${BRIKFACE}</span><div class="ap-hn"><b>Brik</b><small><i class="on"></i>Online</small></div><span class="ap-need">Needs you</span>`;
const FW = [["doc", "DPR"], ["users", "Labour report"], ["box", "Indents"], ["rupee", "Purchase orders"], ["truck", "Material receipt"], ["layers", "Stock"], ["clock", "Attendance"], ["check", "Approvals"], ["search", "RFIs"], ["flag", "NCRs"], ["eye", "Inspections"], ["shield", "Safety"], ["draw", "Drawings"], ["layers", "Revisions"], ["doc", "Documents"], ["doc", "Measurement book"], ["rupee", "Billing"], ["dash", "Weekly plan"], ["meet", "Meetings"], ["doc", "Minutes"], ["chat", "Site chat"], ["mic", "Voice notes"], ["lang", "Any language"], ["cam", "Photos"], ["dash", "Reports"], ["dash", "Dashboards"], ["mail", "Mail"], ["hat", "Contractors"], ["users", "Client portal"], ["lock", "Permissions"], ["bolt", "Reminders"], ["link", "Linked records"], ["truck", "Gate pass"], ["flag", "Issues"], ["check", "Tasks"], ["search", "Search"], ["send", "Follow-ups"], ["clock", "Timeline"]];
const AGENT_PHONES = () => [
  appPhone(brikHead, apPill('Today') + apMe('What needs me today?', '8:05 am') + apBrik(`3 things need you today. The weekly plan is due, masonry on L5 is short by 4, and the client asked about Floor 7.${apTable('Waiting on you', '3', null, [], [['Weekly plan', 'Due 5 pm'], ['Masonry · L5', '18 of 22'], ['Client question', 'Floor 7']], ['Review all', 'Later'])}`, '8:05 am') + apChips(['Who is short today?', 'Show site photos'])),
  appPhone(brikHead, apPill('Today') + apMe('Today’s DPR: Tower A plinth beam concreting done, grids A4 to A6, 22 cum of M25. Shuttering crew 6, masonry gang 8. No safety issues.', '11:43 am') + apBrik(`Got it. Photo attached to the plinth beam task. The DPR is complete. Submit today’s DPR?${apTable('Daily progress report', 'Draft', ['Activity', 'Where', 'Qty'], [['Plinth beam, M25', 'Tower A', '22 cum']], [['Crew', '14'], ['Safety', 'No issues'], ['Goes to', 'Site Group']], ['Submit DPR'])}`, '11:44 am') + apChips(['What needs me?', 'Raise an indent'])),
  appPhone(`<span class="ap-face big grp">CL</span><div class="ap-hn"><b>Client Group</b><small>Priya S, You, Brik</small></div>`, apPill('Today') + apOther('PS', '#0F766E', 'Priya S', 'How is Floor 7 going?', '6:10 pm') + apBrik(`Floor 7 slab is 70% done. The pour is planned for Thursday.${apTable('Weekly report', 'Approved', null, [], [['Overall progress', '62%'], ['Next milestone', 'L7 pour · Thu'], ['Photos', '3 attached']], ['View report'])}`, '6:10 pm') + apChips(['Show site photos', 'When is the pour?']), 'Message'),
].map((ph, i) => `<div class="agph${i ? '' : ' on'}" data-agp="${i}"${i ? ' aria-hidden="true"' : ''}>${ph}</div>`).join('');
const OM_TABS = () => {
  const T = [
    ['users', 'Your team', 'Manage your team', 'A personal Brik for every authorised team member. Report by voice, get reminders and approve from your phone.', ['Personal Brik', 'Voice DPR', 'Approvals'], 'og1',
      `<div class="om-c c1">${fxBox('Today · <b>3 waiting on you</b>', `${fxR('IND', 'ind', 'OPC53 cement, 50 bags', 'Raised by Ramesh K', 'Approve', 'raised')}${fxR('WP', 'dpr', 'Weekly plan · Tower B', 'Due 5:00 pm', 'Due', 'sub')}`, 100)}</div><div class="om-c c2">${fxBox('', `${fxU('Ramesh K · Site engineer', 'L5 shuttering done. 18 masons today.')}${fxB('DPR updated and DLR drafted for your review.')}`, 100)}</div><div class="om-c c3">${fxBox('Done today', `<div class="fx-chk"><span class="ok">✓</span>DPR-258 submitted</div><div class="fx-chk"><span class="ok">✓</span>Attendance · 97 on site</div><div class="fx-chk"><span class="ok">✓</span>Indent approved</div>`, 100)}</div>`],
    ['hat', 'Contractors', 'Manage your contractors', 'Each contractor gets their own chat, login and Brik that chases updates, bills and documents until they are in.', ['Contractor Brik', 'Daily follow-ups', 'RA bills'], 'og2',
      `<div class="om-c c1">${fxBox('Follow-ups', `${fxR('DLR', 'dpr', 'Velan Electricals', 'Today’s DLR missing', 'Reminded', 'raised')}${fxR('RFI', 'ind', 'RFI-014 · Column C4', 'No answer for 3 days', 'Escalated', 'sub')}`, 100)}</div><div class="om-c c2">${fxBox('Velan Electricals', `${fxB('Today’s DLR is missing. Please share by 6 pm.')}${fxU('Velan S · Contractor', 'Sent. 12 electricians on L7.')}`, 100)}</div><div class="om-c c3">${fxBox('Scorecard · <b>this month</b>', `<div class="fx-kpi"><div><small>On time</small><b>92%</b></div><div><small>Open NCRs</small><b>1</b></div></div><div class="fx-bar"><i style="width:92%"></i></div>`, 100)}</div>`],
    ['eye', 'Clients', 'Keep your clients informed', 'Your client gets their own portal and Brik that shares approved progress, answers questions and collects approvals.', ['Client portal', 'Weekly reports', 'Approvals'], 'og3',
      `<div class="om-c c1">${fxBox('Client · <b>Mr. Rao</b>', `${fxU('Mr. Rao · Client', 'When will floor 7 be ready?')}${fxB('Slab finishes this week. Handover on track for March.')}`, 100)}</div><div class="om-c c2">${fxBox('Weekly report', `${fxR('PDF', 'po', 'Tower B · Week 37', 'Approved by Priya S', 'Shared', 'raised')}`, 100)}</div><div class="om-c c3">${fxBox('Client approvals', `<div class="fx-chk"><span class="ok">✓</span>Tile sample · approved</div><div class="fx-chk"><span class="wt">!</span>Kitchen layout<em class="sp sub">Waiting</em></div>`, 100)}</div>`],
  ];
  return `<div class="om-tabs" role="tablist">${T.map((t, i) => `<button type="button" role="tab" class="om-tab${i ? '' : ' on'}" data-om-t="${i}" aria-selected="${!i}">${t[1]}</button>`).join('')}</div>
<div class="om-stage">${T.map((t, i) => `<div class="om-pane ${t[5]}${i ? '' : ' on'}" data-om-p="${i}" role="tabpanel"><div class="om-card"><div class="om-l"><span class="om-ic">${ic(t[0], 26)}</span><h3>${t[2]}</h3><p>${t[3]}</p><div class="om-chips">${t[4].map(c => `<span><img src="/img/brik-head-v2.webp" alt="">${c}</span>`).join('')}</div><div class="btns">${go('brik-agents', 'Explore Brik Agents')}</div></div><div class="om-r">${t[6]}</div></div></div>`).join('')}</div>`;
};
P.home = () => `
<section class="job">
<div class="jbpitch">
<a class="jblaunch" href="/brik-agents"><i></i>Brik Agents are live<span>›</span></a>
<h1>AI that manages<br>your construction.</h1>
<p>From crew attendance to material deliveries, Brik turns site conversations into requests, approvals and daily reports.</p>
<div class="jbactions"><a href="/book-a-demo">Book a demo</a><a href="#demo">See Brik in action</a></div>
</div>
<div class="jbfield"><canvas id="siteModel" role="img" aria-label="Animated construction model with walking crews, cranes and a cement truck connected to Brik."></canvas>
<div class="phoneTip"></div><button class="sitepause" aria-label="Pause site activity">Ⅱ</button></div><div class="k3cta"><button type="button" class="btn btn-s k3ask">Got a site question? Ask Brik <span aria-hidden="true">→</span></button><p class="k3proof">Live on 3 pilot projects: residential, metro and logistics. At <b>Gofar Group</b>, the day’s indents are approved in Brikito.</p></div>
</section><section id="demo" class="askdemo"><div class="wrap">
<h2>One message becomes a record.</h2>
<p>Ask Brik about the same project. Choose a question to see the figures behind the answer.</p>
<div class="askbox">
<div class="askhead"><b>Skyline Residency &nbsp; / &nbsp; Tower B</b><span>Sample project · Day 18</span></div>
<div class="asktabs"></div>
<div class="askgrid"><div><small>Priya · Project manager</small><div class="askquestion"></div>
<small class="briks">✦ &nbsp; Brik</small><div class="askanswer" aria-live="polite"></div></div>
<div class="askrecord"></div></div>
<div class="askfoot"><span></span><button>Replay</button></div>
</div></div></section>
<details class="recordTour"><summary>Watch Brik create the record in site chat</summary><section class="sec-sm ld-sec"><div class="wrap">
<div class="ld ra rv" data-livedemo>
<div class="ra-wrap">
<aside class="ra-side"><div class="ra-logo">${logo(22)}Brikito</div>
<div class="ra-proj"><span>SKY</span><div><b>Skyline Residency</b><small>Aranya Developers</small></div><i>⇅</i></div>
<nav>${[['brik','Brik'],['dash','Insights'],['doc','Internal'],['chat','Chat','',1],['check','Records','4'],['bolt','Activity'],['cam','Media'],['draw','Drawings'],['doc','Documents'],['mail','Mail']].map(n => `<span class="${n[3] ? 'on' : ''}">${n[0] === 'brik' ? '<img src="/img/brik-head-v2.webp" alt="">' : ic(n[0], 15)}${n[1]}${n[2] ? `<em>${n[2]}</em>` : ''}</span>`).join('')}</nav>
<div class="ra-user"><span>P</span><div><b>Priya S</b><small>Project Manager</small></div></div></aside>
<div class="ra-main">
<div class="ra-top"><span class="ra-crumb">Skyline Residency <i>›</i> Chat <i>›</i> <b>Site Group</b></span><span class="ra-ask"><img src="/img/brik-head-v2.webp" alt="">Ask Brik</span></div>
<div class="ra-cols">
<div class="ra-rec"><h4>Records</h4><p class="ra-sub">Every record on this project, in one place.</p>
<div class="ra-tbl"><div class="ra-th"><span>Record</span><span>Reference</span><span>Waiting on</span><span>Status</span></div>
<div class="ra-day">TODAY</div>
<div class="ra-tr ghost" data-ghost><span class="ra-rc"><i class="tb ind">IND</i><span><b data-gname></b><small data-gqty></small></span></span><span class="ra-ref" data-gdate></span><span class="ra-wo"><i class="o"></i>Project Manager</span><span><em class="sp raised">Raised</em></span></div>
<div class="ra-tr"><span class="ra-rc"><i class="tb dpr">DPR</i><span><b>Plinth beam concreting, M25</b><small>Created by Arun Kumar</small></span></span><span class="ra-ref">DPR-003</span><span class="ra-wo"><i class="g"></i>Nobody</span><span><em class="sp sub">Submitted</em></span></div>
<div class="ra-tr"><span class="ra-rc"><i class="tb po">PO</i><span><b>Demo Cement Traders</b><small>Created by John</small></span></span><span class="ra-ref">PO-1</span><span class="ra-wo"><i class="o"></i>Project Manager</span><span><em class="sp pend">Pending approval</em></span></div>
<div class="ra-day">YESTERDAY</div>
<div class="ra-tr"><span class="ra-rc"><i class="tb lb">LB</i><span><b>Bar Bending Crew, 1 line</b><small>Created by Demo Crew</small></span></span><span class="ra-ref">View</span><span class="ra-wo"><i class="g"></i>Nobody</span><span><em class="sp draft">Draft</em></span></div>
<span hidden data-cnt></span></div></div>
<div class="ra-chat"><div class="ra-ch"><span class="ra-gi">${ic('hat', 16)}</span><div><b>Site Group</b><small>24 members</small></div></div>
<div class="ra-tabs"><span class="on">Chat</span><span>Records</span><span>Media</span><span>Files</span></div>
<div class="ld-msgs" data-msgs></div>
<div class="ra-comp"><span class="ra-plus">+</span><span class="ld-in" data-in>Message Site Group · tag @BrikAI</span><span class="ra-tag"><img src="/img/brik-head-v2.webp" alt="">@BrikAI</span><span class="ra-send">${ic('send', 13, '#fff', 2)}</span></div></div>
</div></div></div>
<div class="ld-cursor" data-cursor><svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 2L9 21z" fill="#1154BA" stroke="#fff" stroke-width="1.5"/></svg><span>Brik</span></div>
</div>
<p class="ld-cap rv">Live demo · Brik raises an indent from a chat message, in seconds</p>
</div></section>

</details>
<section class="tg-sec" data-tangle><div class="tg-stick"><div class="wrap">
<div class="tg-heads"><h2 class="d2 tg-h a">Your project is scattered<br><span class="tg-m">across six different tools.</span></h2><h2 class="d2 tg-h b">Brikito brings it<br><span class="tg-g">into one place.</span></h2></div>
<p class="lead tg-lead">Chats, calls, registers, spreadsheets, email and drawing folders. Nobody has the full picture, so work gets chased instead of done.</p>
<div class="tg-stage">
<svg class="tg-svg" viewBox="0 0 1200 380" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<defs><linearGradient id="tgG" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0"><stop offset="0" stop-color="#1154BA"/><stop offset="1" stop-color="#4F86D9"/></linearGradient>
<filter id="tgS" x="-5%" y="-20%" width="110%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#1B2535" flood-opacity=".12"/></filter></defs>
<path class="tg-rope" filter="url(#tgS)" d="M-30 210 C 80 210 120 120 190 140 S 300 320 220 310 S 150 170 270 160 S 430 240 380 280 S 290 200 420 170 C 520 145 560 240 610 205 S 660 90 720 150 S 700 300 650 265 S 700 150 800 170 C 900 190 920 110 980 140 S 1060 270 1000 280 S 960 165 1060 185 S 1170 210 1240 210"/>
<path class="tg-line" d="M-30 210 L 1240 210"/>
</svg>
<div class="tg-items">
${[['chat', '#22C55E', 14, 30, 'Site chats'], ['mail', '#3B82F6', 24, 70, 'Email'], ['layers', '#16A34A', 33, 26, 'Spreadsheets'], ['doc', '#F59E0B', 59, 72, 'Registers'], ['mic', '#EF4444', 66, 22, 'Calls'], ['draw', '#1154BA', 84, 66, 'Drawings']].map((t, i) => `<span class="tg-ic" style="--x:${t[2]}%;--y:${t[3]}%;--c:${t[1]};--i:${i}" title="${t[4]}">${ic(t[0], 22, t[1], 2)}<small>${t[4]}</small></span>`).join('')}
${[['Which drawing is latest?', 44, 8], ['Who approved this?', 86, 22], ['Where is today’s DPR?', 76, 86], ['Did the cement arrive?', 6, 80]].map((q, i) => `<span class="tg-q" style="--x:${q[1]}%;--y:${q[2]}%;--i:${i}">${q[0]}</span>`).join('')}
${[['DPRs', 8], ['Indents', 20], ['Attendance', 32], ['Approvals', 68], ['Drawings', 80], ['Reports', 92]].map((o, i) => `<span class="tg-out o${i}" style="--x:${o[1]}%;--i:${i}"><i></i>${o[0]}</span>`).join('')}
<span class="tg-hub"><span class="tg-logo">${logo(26, 'white')}</span><b>Brikito</b><small>One connected workspace</small></span>
</div></div></div></div></section>

<section class="bm" data-brand><div class="bm-bg" aria-hidden="true"></div><div class="wrap bm-in">
<div class="bm-copy"><p class="eyebrow bm-eb">Meet Brik</p><h2 class="bm-h">Your AI agent<br>for every site.</h2><p class="bm-lead">Brik plans, chases, records and reports, so your people can get back to building.</p>
<div class="btns">${go('brik-agents', 'Meet Brik Agents')}${go('book-a-demo', 'Request a demo', 'btn btn-s')}</div></div>
<div class="bm-art"><span class="bm-halo"></span><img class="bm-img" src="/img/brik-o.webp" alt="Brik, the Brikito AI agent mascot in a hard hat and safety vest" width="876" height="1385" loading="lazy" decoding="async">
<span class="bm-chip c1">${ic('check', 14, '#16A34A', 2.4)}DPR submitted</span><span class="bm-chip c2">${ic('box', 14, '#D97706', 2)}Indent raised</span><span class="bm-chip c3">${ic('users', 14, '#1154BA', 2)}22 on site</span></div>
</div></section>

<section class="sec-sm"><div class="wrap"><div class="om-head">${head('Brik Agents', 'One agent for everyone on your project.', 'Your team, your contractors and your clients, each with their own Brik, while your people stay in control.', 'center')}</div>
<div class="om" data-om>${OM_TABS()}</div></div></section>
<section class="sec dark outcomes"><div class="wrap">
<div class="secthead rv"><p class="eyebrow">On live sites · 2026</p><h2 class="d2">One app in place of six.</h2><p class="lead">Live on residential, metro and logistics sites.</p></div>
<div class="stats"><div class="stat rv dl0"><b >6→1</b><span>tools brought together in one workspace</span></div><div class="stat rv dl1"><b data-count="3">3</b><span>live projects on one login</span></div><div class="stat rv dl2"><b data-count="92%">92%</b><span>on-site attendance captured by selfie check-in</span></div><div class="stat rv dl3"><b data-count="9 days">9 days</b><span>of schedule slippage identified on day one</span></div></div>
<div class="rv" style="margin-top:90px;display:flex;gap:22px;align-items:center;border-top:1px solid #2A2A30;padding-top:40px">
<span style="width:56px;height:56px;border-radius:50%;background:#031A40;display:flex;align-items:center;justify-content:center;font-family:var(--ui);font-weight:600;flex:none">SR</span>
<div><p style="font-family:var(--ui);font-size:clamp(20px,2.2vw,28px);letter-spacing:-.02em;line-height:1.3">At Gofar Group, the day’s indents are approved from the Brikito app.</p><p class="muted" style="margin-top:8px">SR Ilangovan · Director, Gofar Group</p></div></div>
</div></section>

<section class="sec alt consec"><div class="wrap">
<div class="secthead center rv"><p class="eyebrow grad">Brikito Console</p><h2 class="d2">Your construction.<br>In command.</h2><p class="lead">A central workspace for project managers, administrators and leadership. See the full picture, understand what needs attention and make informed decisions.</p><div class="btns" style="justify-content:center">${go('console', 'Explore the Console')}${go('book-a-demo', 'Request a demo', 'btn btn-s')}</div></div>
<div class="siteboard">
<div class="boardtitle"><b>Tower B &nbsp; / &nbsp; Daily brief</b><span>Illustrative view · Day 18</span></div>
<div class="briefgrid"><div><small>Concrete poured this week</small><strong>90 m³ today</strong>
<svg viewBox="0 0 460 145" aria-label="Illustrative pour trend over five days" role="img">
<defs><linearGradient id="cast" x2="0" y2="1"><stop stop-color="#668eff" stop-opacity=".5"/><stop offset="1" stop-color="#668eff" stop-opacity="0"/></linearGradient></defs>
<path d="M0 15H460 M0 55H460 M0 95H460 M0 135H460" stroke="#ffffff20" fill="none"/>
<path d="M0 112L115 80 230 94 345 47 455 27V140H0Z" fill="url(#cast)"/><path d="M0 112L115 80 230 94 345 47 455 27" fill="none" stroke="#95b9ff" stroke-width="3"/><circle cx="455" cy="27" r="5" fill="#fff"/>
</svg><div class="dayaxis"><span>Day 14</span><span>Day 15</span><span>Day 16</span><span>Day 17</span><span>Day 18</span></div></div>
<div><small>Today’s site summary</small><div class="briefline">Crew on site <b>22 workers</b></div><div class="briefline">Cement received <b>100 bags</b></div><div class="briefline">Cement in stock <b>40 bags</b></div><div class="briefline">Daily pour target <b>90%</b></div></div></div>
<div class="briefalert"><b>✦ &nbsp; Brik</b> &nbsp; Tomorrow’s request for 50 bags of cement is waiting for approval.</div></div></div></section>
<section class="sec fw-sec"><div class="wrap">
${head('One connected workspace', 'Every record, Brik Agents and your people. In Brikito.', 'Built to replace scattered chats, registers, spreadsheets and folders.', 'center')}
</div>
<div class="fw" data-fw>${FW.map((f, k) => `<span class="fw-c" style="--d:${(k * 37) % 11}"><i>${ic(f[0], 22, '#00081A', 1.6)}</i>${f[1]}</span>`).join('')}
<a class="fw-big fw-a fw-v" href="/brikvision"><span class="fw-tag">Brik Vision · In development</span><b>Site intelligence<br>that sees the ground</b><span class="fw-cams"><img src="/img/cam-real-activity.webp" alt="" loading="lazy"><img src="/img/cam-real-occupancy.webp" alt="" loading="lazy"><img src="/img/cam-real-zone.webp" alt="" loading="lazy"><img src="/img/cam-real-ppe.webp" alt="" loading="lazy"></span></a>
<a class="fw-big fw-b" href="/console"><span class="fw-tag dark">Brikito Console</span><b>Every project,<br>in command</b><span class="smallboard"><small>Daily brief · Example</small><strong>90% poured</strong><i></i><span>22 on site</span><span>1 approval pending</span></span></a>
</div></section>

<section class="sec-sm productsDark"><div class="wrap">
${head('Our products', 'AI that manages your construction.', 'Intelligence for your teams today. Site intelligence and robotics on the way.', 'center')}
<div class="tiles t3" data-tilt>
<a class="tile dk rv" href="/brik-agents">${status('agents')}<h3>Brik Agents</h3><p class="muted">Intelligence that manages your teams, coordinates your contractors and keeps your clients informed.</p><span class="link">Explore Brik Agents ${chev}</span>
<div class="vis"><div class="win" style="width:92%;max-width:440px;border-radius:18px 18px 0 0;background:#03112B;border-color:#2A2A30"><div class="seq" style="padding:18px;display:flex;flex-direction:column;gap:10px;font-size:13px">
<div class="msg me" style="align-self:flex-end;background:#2A2A30">What’s waiting for my approval on Tower B?</div>
<div class="msg" style="background:#031A40;color:#E5E5EA;max-width:100%"><b>3 items need you today.</b> The cement PO is urgent: 12 bags on hand, about 14 used a day.</div>
<div class="card-in" style="background:#031A40;border-color:#2A2A30;color:#fff"><div class="row"><b>PO-2291 · UltraTech</b><span>50 bags OPC 53</span></div><div class="acts"><i style="background:#2A2A30;color:#fff">Show other 2</i><i class="pr" style="background:#fff;color:#000">Approve PO</i></div></div></div></div></div></a>
<a class="tile rv" href="/brikvision">${status('vision')}<h3>Brik Vision</h3><p class="muted">Site intelligence designed to observe, measure and report what is happening on the ground.</p><span class="link">Explore Brik Vision ${chev}</span>
<div class="vis"><div class="cams seq" style="width:100%;margin-bottom:-2px">${realCam('cam-real-activity', 'CAM 01 · SITE ACTIVITY', 'AI CCTV view of active construction work and workers', 'CREW ACTIVE')}${realCam('cam-real-zone', 'CAM 02 · WORK ZONE', 'AI CCTV view of a formwork work zone', 'FORMWORK ACTIVE')}${realCam('cam-real-occupancy', 'CAM 03 · OCCUPANCY', 'AI CCTV counting construction workers on site', 'HEADCOUNT 16')}${realCam('cam-real-ppe', 'CAM 04 · SAFETY / PPE', 'AI CCTV detecting workers and safety helmets', 'HELMET DETECTION')}</div></div></a>
<a class="tile dk rv dl1" href="/brik-robotics">${status('future')}<h3>Brik Robotics</h3><p class="muted">Our future frontier: intelligent machines that bring construction management into the physical world.</p><span class="link">Discover our future vision ${chev}</span>
<div class="vis"><div class="robo soon"><div class="robo-blur">${ic('robot', 150, '#fff', 1)}</div><span class="soon-tag"><i></i>Coming soon</span></div></div></a>
</div>
<p class="rv" style="text-align:center;margin-top:40px;font-size:17px;color:var(--muted)"><b style="color:var(--ink)">Two platforms. One connected intelligence.</b> <a class="link" href="/console">Brikito Console</a> for project control. <a class="link" href="/brikito-app">Brikito App</a> for conversations, coordination and execution.</p></div></section>

<section class="sec dark"><div class="wrap">
<div class="secthead rv"><p class="eyebrow">Our commitments</p><h2 class="d2">Built on trust.</h2></div>
<div class="vals">${[['You stay in control', 'Review drafts and approve actions where required.'], ['Permissions intact', 'Existing permissions and business approvals stay in place.'], ['Information protected', 'Internal rates, wages, margins and private chats stay confidential.'], ['Never invented', 'Brik explains verified progress. No made-up answers or promises.']].map((v, i) => `<div class="val rv dl${i}"><small>${['i', 'ii', 'iii', 'iv'][i]}.</small><h4>${v[0]}</h4><p>${v[1]}</p></div>`).join('')}</div></div></section>

<section class="sec"><div class="wrap" style="max-width:860px">
${head('FAQ', 'Questions builders ask us.', '', 'center')}
${faq([['Do my site teams need training?', 'Brikito works like a conversation. Teams describe site work by chat or voice, and Brik prepares supported records for them to review.'], ['What does Brikito replace?', 'Scattered group chats, paper registers, drawing folders, email threads and spreadsheets. DPRs, indents, approvals, follow-ups and reports run in one connected workspace.'], ['Can contractors and clients use it?', 'Yes, through invited access with their own permissions. Contractors communicate through the App without adopting a second internal system, and clients get a direct, professional channel.'], ['Is my project information safe?', 'Existing permissions and approvals stay intact. Internal rates, wages, margins and private conversations stay confidential, and client agents share only authorised content.'], ['Is Brik Vision available?', 'Brik Vision is in development, starting with Vision 1.0 Presence: counting people entering and leaving site, without facial recognition.']])}
</div></section>

${cta('Get the work done. Without the chasing.', 'Ask, delegate, review and approve through the Brikito App or Console.', ['book-a-demo', 'Request a demo'], ['brik-agents', 'Explore Brik Agents'])}`;

const TABS = [
  ['Chats', 'Group chats, DMs and Brik in one inbox.', ['Auto-tagged messages: update, attendance, enquiry, ticket', 'Voice notes transcribed in 7 languages', 'Polls and project groups by block, trade or contractor'], () => phone('Tower B · Site Team', '142 messages today', m('Anil · Supervisor', '8:46', '▶ 0:21 Tamil voice note', ['ATTENDANCE · 48 present', 't-at']) + m('Rajesh', '8:42', 'Slab L7 cast, 142 cum', ['UPDATE', 't-up']) + m('Fatima', '11:20', 'Rev 2 for L4 plumbing?', ['ENQUIRY', 't-en']) + brik('Rev 2 is the latest. Linked in thread.'))],
  ['Brik', 'Ask in plain language. Approve in a tap.', ['Pending approvals with stock, cost and history', 'Drafted replies and POs, never auto-sent', 'Answers scoped to your role, across projects'], () => phone('Brik', 'Your project assistant', m('You', '18:02', 'Pending approvals?', null, true) + brik('<b>3 waiting:</b> cement indent (urgent), overtime for 6 masons, L4 drawing sign-off.') + `<div class="card-in"><div class="row"><b>PO-2291</b><span>UltraTech</span></div><div class="row"><span>50 bags OPC 53</span><b>Tower B</b></div><div class="acts"><i>Edit quantity</i><i class="pr">Approve</i></div></div>`, 'Ask Brik anything…')],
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
const roadmap = () => `<div class="road">${[['01', 'Brik Agents', 'Brik goes from answering to doing the work, with your approval', true], ['02', 'Site chat', 'In development', false], ['03', 'Reports', 'Next', false], ['04', 'Brik Vision', 'In development · Vision 1.0 first', false], ['05', 'Brik Robotics', 'Future roadmap', false]].map((r, i) => `<div class="rv dl${i}"><span class="pin ${r[3] ? 'on' : ''}">${r[0]}</span><h4>${r[1]}</h4><p class="muted">${r[2]}</p></div>`).join('')}</div>`;
function camTile(img, label, boxes, foot, red = []) {
  return `<div class="cam"><img src="/img/${img}.webp" alt="Simulated ${label.toLowerCase()} camera view" loading="lazy"><span class="lbl">${label}</span><span class="rec">REC</span>${boxes.map((b, i) => `<span class="bbox ${red.includes(i) ? 'r' : ''}" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%"><i>${b[4]}</i></span>`).join('')}<span class="foot">${foot}</span></div>`;
}
function sCurve(small) {
  return `<svg viewBox="0 0 520 ${small ? 150 : 260}" width="100%" role="img" aria-label="Planned, earned and spent curves; earned value trails the plan"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#00081A" stop-opacity=".08"/><stop offset="1" stop-color="#00081A" stop-opacity="0"/></linearGradient></defs>
${small ? '' : '<g stroke="#E5E5EA">' + [50, 100, 150, 200].map(y => `<line x1="0" x2="520" y1="${y}" y2="${y}"/>`).join('') + '</g>'}
<path d="M0 ${small ? 140 : 240} C 150 ${small ? 130 : 220}, 260 ${small ? 70 : 120}, 520 ${small ? 10 : 20}" fill="none" stroke="#00081A" stroke-width="2.5"/>
<path d="M0 ${small ? 140 : 240} C 150 ${small ? 135 : 232}, 260 ${small ? 98 : 168}, 330 ${small ? 80 : 140}" fill="none" stroke="#1154BA" stroke-width="2.5"/>
<path d="M0 ${small ? 140 : 240} C 150 ${small ? 128 : 215}, 250 ${small ? 72 : 120}, 330 ${small ? 56 : 96}" fill="none" stroke="#C93A2E" stroke-width="2.5" stroke-dasharray="5 5"/>
<g font-family="Inter" font-size="${small ? 11 : 13}" font-weight="600"><text x="440" y="${small ? 24 : 36}" fill="#00081A">Planned</text><text x="340" y="${small ? 92 : 156}" fill="#1154BA">Earned</text><text x="340" y="${small ? 54 : 92}" fill="#C93A2E">Spent</text></g></svg>`;
}

// ---------------- product pages ----------------
const realCam = (img, label, alt, foot) => `<div class="cam real"><img src="/img/${img}.webp" alt="${alt}" loading="lazy"><span class="lbl">${label}</span><span class="rec">REC</span><span class="foot">${foot}</span></div>`;
const camGrid = () => `<div class="cams">${realCam('cam-real-activity', 'CAM 01 · SITE ACTIVITY', 'AI CCTV view of active construction work and workers', 'CREW ACTIVE')}${realCam('cam-real-zone', 'CAM 02 · WORK ZONE', 'AI CCTV view of a formwork work zone', 'FORMWORK ACTIVE')}${realCam('cam-real-occupancy', 'CAM 03 · OCCUPANCY', 'AI CCTV counting construction workers on site', 'HEADCOUNT 16')}${realCam('cam-real-ppe', 'CAM 04 · SAFETY / PPE', 'AI CCTV detecting workers and safety helmets', 'HELMET DETECTION')}</div>`;
const camGridOld = () => `<div class="cams">${camTile('cam-gate', 'CAM 01 · SITE ACTIVITY', [[13, 37, 6, 13, 'person .97'], [48, 62, 6, 14, 'person .95'], [74, 56, 6, 13, 'person .94']], 'CREW ACTIVE')}${camTile('cam-zone', 'CAM 02 · WORK ZONE', [[55, 20, 33, 75, 'formwork active']], 'ZONE B · ACTIVE')}${camTile('cam-crew', 'CAM 03 · OCCUPANCY', [[18, 36, 7, 17, 'person'], [46, 26, 7, 20, 'person'], [37, 53, 9, 18, 'person'], [70, 41, 8, 17, 'person']], 'HEADCOUNT 16')}${camTile('cam-ppe', 'CAM 04 · SAFETY / PPE', [[44, 12, 10, 24, 'no helmet']], '1 FLAG · ZONE B', [0])}</div>`;
const REPORTS = [['DPR', 'Daily Progress Report', 'Updates, attendance, GRN'], ['DLR', 'Daily Labour Report', 'Selfie check-in and voice counts: attendance, hours and OT by team and contractor'], ['BOQ', 'Bill of Quantities', 'Drawings and measurements'], ['BBS', 'Bar Bending Schedule', 'Structural drawings: bar marks, shapes, diameters, cut lengths, weights'], ['EST', 'Estimation', 'BOQ, rates and consumption'], ['SCH', 'Schedule', 'Weekly plans and progress: plan vs actual and slippage'], ['FAB', 'Fabrication Drawing', 'Drawing library, latest revision tagged'], ['GRN', 'Goods Received Note', 'POs, gate and store entries'], ['STK', 'Stock Statement', 'GRN, issues and indents: opening, received, issued, closing']];
const occChart = () => {
  const pts = [[0, 4], [1, 30], [2, 62], [3, 78], [4, 82], [5, 70], [6, 52], [7, 76], [8, 80], [9, 74], [10, 46], [11, 12]];
  const X = i => 40 + i * 48, Y = v => 200 - v * 1.7;
  const d = pts.map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ' ' + Y(p[1]).toFixed(1)).join('');
  return `<figure class="rv" style="margin:0;padding:24px;border:1px solid var(--line);border-radius:20px;background:#fff"><figcaption style="font-family:var(--ui);font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:12px">Illustrative occupancy · one working day</figcaption>
<svg viewBox="0 0 600 230" width="100%" role="img" aria-label="Illustrative chart of people on site across one working day, rising in the morning, dipping at lunch and falling in the evening"><g font-family="Inter, sans-serif" font-size="11" fill="#6E6E73">${[0, 50, 100].map(v => `<line x1="40" x2="580" y1="${Y(v)}" y2="${Y(v)}" stroke="#E5E5EA"/><text x="30" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}${[['8 am', 0], ['11 am', 3], ['1 pm', 5], ['4 pm', 8], ['7 pm', 11]].map(t => `<text x="${X(t[1])}" y="222" text-anchor="middle">${t[0]}</text>`).join('')}</g><path d="${d}L${X(11)} 200L${X(0)} 200Z" fill="rgba(17,84,186,.10)"/><path d="${d}" fill="none" stroke="#5B94EB" stroke-width="2.5" stroke-linejoin="round"/></svg></figure>`;
};
const VXV_ = () => ({
  'Live manpower count': fxBox('Gate 1 · <b>Live</b>', `<div class="fx-kpi"><div><small>Inside now</small><b>97</b></div><div><small>In today</small><b>112</b></div><div><small>Peak</small><b>104</b></div></div><div class="fx-bar"><i style="width:86%"></i></div>`),
  'Presence hours': fxBox('Today · <b>person-hours</b>', `<div class="fx-bars">${[30, 55, 80, 92, 88, 70, 40].map((h, k) => `<i style="height:${h}%"${k === 3 ? ' class="p"' : ''}></i>`).join('')}</div><div class="fx-r"><div><b>742 person-hours</b><small>8 am to 6 pm</small></div></div>`),
  'Compare against reports': fxBox('Tower B · <b>Today</b>', `<div class="fx-r"><i class="tb dpr">CAM</i><div><b>Camera count</b><small>Gate 1 and 2</small></div><em class="sp raised">97</em></div><div class="fx-r"><i class="tb ind">DLR</i><div><b>Labour reports</b><small>4 contractors</small></div><em class="sp sub">102</em></div>`),
  'Know when data is missing': fxBox('Camera health', `<div class="fx-chk"><span class="ok">✓</span>Gate 1 · online</div><div class="fx-chk"><span class="ok">✓</span>Gate 2 · online</div><div class="fx-chk"><span class="wt">!</span>Yard camera · offline 2 h<em class="sp sub">Flagged</em></div>`),
  'Workforce categories': `<div class="fx-camw">${'CAMV'}</div>`,
  'Zone-wise teams': fxBox('Zones · <b>now</b>', `<div class="fx-r"><i class="tb dpr">L5</i><div><b>Masonry</b><small>18 people</small></div></div><div class="fx-r"><i class="tb po">L7</i><div><b>Shuttering</b><small>12 people</small></div></div><div class="fx-r"><i class="tb ind">YD</i><div><b>Material yard</b><small>6 people</small></div></div>`),
  'Tools and equipment': fxBox('Equipment seen', `<div class="fx-chk"><span class="ok">✓</span>Tower crane · active</div><div class="fx-chk"><span class="ok">✓</span>Concrete pump · L7</div><div class="fx-chk"><span class="wt">!</span>Mixer idle 3 h<em class="sp sub">Noted</em></div>`),
  'Activity monitoring': fxBox('L7 · <b>slab work</b>', `<div class="fx-ph"><span style="background-image:url(/img/cam-real-zone.webp)"></span><span style="background-image:url(/img/cam-real-activity.webp)"></span></div><div class="fx-r"><div><b>Shuttering in progress</b><small>Seen 9:10 am to now</small></div><em class="sp sub">Active</em></div>`),
  'Site conditions': fxBox('Site conditions', `<div class="fx-r"><i class="tb ind">⚠</i><div><b>Debris near stairwell</b><small>Zone L5 · 10:42 am</small></div><em class="sp sub">Review</em></div><div class="fx-r"><i class="tb dpr">☂</i><div><b>Rain detected</b><small>Yard · 2:15 pm</small></div></div>`),
  'Ask about your site': fxBox('', `${fxU('Priya S · Project manager', 'How many people were on L7 at 3 pm?')}${fxB('About 14, seen on the L7 camera. 2 photos attached.')}`),
  'Activity and progress': fxBox('Tower B · <b>progress</b>', `<div class="fx-kpi"><div><small>Observed</small><b>46%</b></div><div><small>Planned</small><b>48%</b></div></div><div class="fx-bar"><i style="width:46%"></i></div>`),
  'Workforce intelligence': fxBox('This week', `<div class="fx-bars">${[60, 72, 68, 80, 76, 50].map((h, k) => `<i style="height:${h}%"${k === 3 ? ' class="p"' : ''}></i>`).join('')}</div>`),
  'Safety intelligence': `<div class="fx-camw">${'CAMP'}</div>`,
  'Materials and equipment': fxBox('Material yard', `<div class="fx-r"><i class="tb ind">CEM</i><div><b>Cement bags</b><small>Low stack seen</small></div><em class="sp sub">Check</em></div><div class="fx-r"><i class="tb po">STL</i><div><b>Steel bundles</b><small>Delivered 11:20 am</small></div><em class="sp raised">Seen</em></div>`),
  'Identity, where authorised': fxBox('Authorised access', `<div class="fx-r lock"><i class="tb lb">🔒</i><div><b>Identity off by default</b><small>Turned on only where authorised</small></div></div>`),
  'Evidence-led reporting': fxBox('', `${fxB('Possible missing helmet at L5. Evidence attached for your review.')}<div class="fx-acts"><i>Dismiss</i><i class="pr">Create observation</i></div>`),
});
const vboxes = items => `<div class="g3 fx-grid">${items.map((it, i) => `<div class="fx rv dl${i % 3}"><div class="fx-vis t${i % 6}">${(VXV_()[it[1]] || '').replace('CAMV', '<div class="fx-cam" style="background-image:url(/img/cam-real-occupancy.webp)"><span>CAM 03 · L5</span><em>12 workers · 2 supervisors</em></div>').replace('CAMP', '<div class="fx-cam" style="background-image:url(/img/cam-real-ppe.webp)"><span>CAM 04 · SAFETY</span><em>Helmets checked</em></div>')}</div><div class="fx-body"><h3>${it[1]}</h3><p>${it[2]}</p></div></div>`).join('')}</div>`;
P.brikvision = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy">
<div class="rv">${status('vision')}</div><p class="eyebrow rv" style="margin-top:22px">Brik Vision</p><h1 class="d1 rv dl1">Your site.<br>Always in sight.</h1>
<p class="lead rv dl2">Designed to monitor your construction site around the clock, turn camera observations into useful intelligence and report what matters.</p>
<div class="btns rv dl3" style="justify-content:center">${go('book-a-demo', 'Register interest')}<a class="btn btn-s" href="#roadmap" data-scroll="roadmap">See the roadmap</a></div></div>
<div class="zoom" style="max-width:1000px;margin:70px auto 0"><div class="win" style="background:#00081A;border-color:#031A40"><div class="bar" style="background:#03112B;border-color:#031A40"><i style="background:#2A2A30"></i><i style="background:#2A2A30"></i><i style="background:#2A2A30"></i><span style="color:#8E8E95">Illustrative views · Brik Vision is in development</span></div><div style="padding:12px">${camGrid()}</div></div></div></div></section>
<section class="sec alt" id="roadmap"><div class="wrap">${head('Three generations', 'Don’t just watch footage. Understand your site.', 'Continuous monitoring where cameras, connectivity and coverage permit. Ask Brik about observed conditions and receive relevant evidence.', 'center')}
<div class="tiles t3 ag-tiles vg-tiles" data-tilt>
<a class="tile dk rv" href="#v1" data-scroll="v1"><span class="chip"><span class="ico-s">${ic('users', 14, '#fff', 2)}</span>Initial release scope</span><h3>Vision 1.0 · Presence</h3><p class="muted">Count people entering and leaving. Understand live occupancy and manpower trends.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="vg-cam" style="background-image:url(/img/cam-real-occupancy.webp)"><span>CAM 01 · GATE</span><em>IN 112 · OUT 15 · INSIDE 97</em></div></div></a>
<a class="tile rv" href="#v2" data-scroll="v2"><span class="chip"><span class="ico-s">${ic('eye', 14, '#fff', 2)}</span>Planned</span><h3>Vision 2.0 · Monitor</h3><p class="muted">Workforce categories, zone-level teams, tools, equipment and site activities.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="vg-cam" style="background-image:url(/img/cam-real-zone.webp)"><span>CAM 02 · WORK ZONE L7</span><em>Shuttering · 12 people</em></div></div></a>
<a class="tile dk rv" href="#vpro" data-scroll="vpro"><span class="chip"><span class="ico-s">${ic('layers', 14, '#fff', 2)}</span>Future roadmap</span><h3>Vision Pro · Intelligence</h3><p class="muted">Activity-level progress, safety and evidence-backed site intelligence.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="vg-cam" style="background-image:url(/img/cam-real-ppe.webp)"><span>CAM 04 · SAFETY</span><em>Evidence ready for review</em></div></div></a>
</div></div></div></section>
<section class="sec" id="v1"><div class="wrap">
${head('Vision 1.0 · Initial release scope', 'Know how many people are on site.', 'Entrance cameras track arrivals and departures across configured gates, giving you a live estimate of site occupancy without facial recognition.', 'center')}<div class="v1-chart rv">${occChart()}</div>
<div style="margin-top:56px">${vboxes([['users', 'Live manpower count', 'See detected entries, exits, current occupancy and peak presence across monitored entrances.'], ['clock', 'Presence hours', 'Understand aggregate person-hours and hourly workforce trends without claiming individual working hours.'], ['att', 'Compare against reports', 'Compare camera-observed headcounts with planned manpower and contractor-submitted labour reports.'], ['flag', 'Know when data is missing', 'Flag camera outages, incomplete coverage and uncertain counts so users can verify the numbers.']], 'g4')}</div></div></section>
<section class="sec alt" id="v2"><div class="wrap">${head('Vision 2.0 · Planned', 'See what’s happening. Across your site.', 'Extend beyond entry gates into work zones, material yards and other monitored areas. Understand visible site activity and resource movement.', 'center')}
${vboxes([['users', 'Workforce categories', 'Estimate workers, supervisors and visitors using configured PPE colours and other validated visual cues.'], ['layers', 'Zone-wise teams', 'Observe where groups of workers are present and track changes in manpower distribution.'], ['truck', 'Tools and equipment', 'Detect supported visible equipment, machinery and tools. Track observable movement and location.'], ['dash', 'Activity monitoring', 'Recognise supported construction activities and produce time-stamped observations for review.'], ['flag', 'Site conditions', 'Flag visible obstructions, housekeeping concerns and unusual movements within monitored areas.'], ['search', 'Ask about your site', 'Request the latest observations by zone, activity or time period, with supporting images where available.']])}</div></section>
<section class="sec" id="vpro"><div class="wrap">${head('Vision Pro · Future roadmap', 'Understand how your site performs.', 'Advanced visual intelligence designed to connect site observations with construction schedules, resources, safety and project records.', 'center')}
${vboxes([['dash', 'Activity and progress', 'Recognise supported activities, estimate observable progress and compare with planned work.'], ['users', 'Workforce intelligence', 'Observe activity and inactivity patterns by zone and team; distinguish presence from verified productivity.'], ['shield', 'Safety intelligence', 'Flag possible PPE violations, unsafe access and visible hazards for qualified human review.'], ['box', 'Materials and equipment', 'Monitor visible storage, movement and equipment utilisation; reconcile with supporting records.'], ['lock', 'Identity, where authorised', 'Optional future identity recognition only with lawful basis, appropriate notices, consent where required and strict access controls.'], ['doc', 'Evidence-led reporting', 'Generate time-stamped observations and summaries, with confidence and coverage limitations clearly shown.']])}</div></section>
<section class="sec dark"><div class="wrap">${head('Connected intelligence', 'Vision observes. Agents take it forward.', 'Convert visual observations into useful construction management actions rather than leaving them buried in camera footage.', 'center')}
<div class="vals" style="grid-template-columns:repeat(5,1fr)">${[['01', 'Observe', 'Vision detects a possible safety concern, manpower discrepancy or activity change.'], ['02', 'Investigate', 'Brik checks relevant project records, schedules and existing reports.'], ['03', 'Prepare', 'Brik prepares a supported safety observation, issue, incident or site instruction for review.'], ['04', 'Coordinate', 'The authorised team confirms, assigns and follows up through existing workflows.'], ['05', 'Verify', 'New evidence helps the team assess whether the issue has been resolved.']].map((v, i) => `<div class="val rv dl${i % 3}"><small>${v[0]}</small><h4>${v[1]}</h4><p>${v[2]}</p></div>`).join('')}</div>
<p class="rv" style="margin-top:40px;max-width:760px;color:#C7C7CC;font-size:17px;line-height:1.6"><b style="color:#fff">Example: a possible missing helmet is detected.</b> Brik prepares an evidence-linked safety observation, alerts the responsible team and follows up after review. No automatic certification or unsupported accusation.</p></div></section>
<section class="sec"><div class="wrap narrow">${head('', 'Brik Vision, answered.', '')}${faq([['Is Brik Vision available today?', 'Brik Vision is in development. Vision 1.0 (Presence) is the initial release scope, Vision 2.0 (Monitor) is planned, and Vision Pro (Intelligence) is on our future roadmap.'], ['Does Vision 1.0 use facial recognition?', 'No. Vision 1.0 counts arrivals and departures at configured gates to estimate site occupancy, without facial recognition.'], ['Does it measure individual working hours?', 'No. Vision 1.0 reports aggregate person-hours and hourly trends, not individual working hours.'], ['How reliable are the numbers?', 'Monitoring works where cameras, connectivity and coverage permit. Brik flags camera outages, incomplete coverage and uncertain counts so your team can verify the numbers.'], ['Who decides on a safety observation?', 'Your team. Brik prepares an evidence-linked observation for review, and the authorised team confirms, assigns and follows up.']])}</div></section>
${explore('brikvision')}${cta('Your site. Always in sight.', 'Tell us about your sites and cameras, and be among the first to use Brik Vision.', ['book-a-demo', 'Register interest'], ['brik-agents', 'Explore Brik Agents'])}`;

P['how-it-works'] = () => `
<section class="hero" style="padding-bottom:60px"><div class="wrap"><div class="copy"><p class="eyebrow rv">How it works</p><h1 class="d1 rv dl1">Watch a site<br>run itself.</h1><p class="lead rv dl2">Five real workflows, played out in the app. Scroll at your own pace.</p></div></div></section>
${[
  ['01', 'Chat to approval', 'One message becomes a record.', ['Suresh types a request in the site chat.', 'Brik spots an indent and structures it.', 'The office sees the card immediately.', 'One tap approves it and drafts the PO.'], 'From chat chaos to an audit trail, in one message.', () => phone('Tower B · Site Team', '9:18', m('Suresh', '9:18', 'Need 50 bags of cement for Tower B slab by Friday.', ['TICKET', 't-tk']) + brik('Indent #142 created.') + `<div class="card-in"><div class="row"><b>Indent #142</b><span class="pill p-ok">APPROVED</span></div><div class="row"><span>Material</span><b>OPC 53 cement</b></div><div class="row"><span>Qty</span><b>50 bags</b></div><div class="row"><span>Site</span><b>Tower B · slab</b></div><div class="row"><span>Need by</span><b>Friday</b></div></div>` + brik('Indent #142 approved · PO drafted'))],
  ['02', 'Ask Brik anything', 'The site answers back.', ['Ask in plain language.', 'Get counted, flagged progress.', 'Ask a follow-up, like a conversation.'], 'Your site’s memory, on demand.', () => phone('Brik', 'online · always on', m('You', '18:02', 'What was my progress last week?', null, true) + brik('<b>Most of the week’s plan done.</b><br>• L7 slab shuttering finished<br>• Column cages C4 to C9 tied<br>• Block B plumbing first fix started<br><span style="color:var(--bad)">Waterproofing crew 2 days behind</span>') + m('You', '18:03', 'And my attendance last month?', null, true) + brik('<b>24 / 26</b> days present.'), 'Ask a follow-up…')],
  ['03', 'CCTV intelligence', 'Four feeds. One sentence each.', ['Your existing cameras, watched 24/7.', 'People and progress read from the frame.', 'Stock on the shelves counted.', 'Idle time flagged to the minute.'], 'Cameras you already have. Eyes you never did.', () => `<div style="width:100%"><div class="win" style="background:#00081A;border-color:#031A40;padding:10px">${camGrid()}</div><div class="feed">${[['Progress', 'Slab shuttering ~60% · Tower B'], ['On site', '42 labour · 3 engineers'], ['Store', 'Cement 134 bags · steel 2.1 t'], ['Crew', 'Pour active 6.2 of 8 hrs · idle 14:10–14:40']].map(e => `<div><time style="font-family:var(--body);font-weight:600;color:var(--ink)">${e[0]}</time><span>${e[1]}</span><span></span></div>`).join('')}</div><p class="muted" style="font-size:13px;margin-top:10px">Simulated camera views.</p></div>`],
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
  ['Professional', 'Most popular', 'For teams that execute their own work and oversee contractors.', 'On request', '', 'Everything in Standard, plus', 'Enquire now', '#book-a-demo', ['Up to 5 active projects and 75 users', 'Contractor oversight: a coordination group per contractor and a performance dashboard', 'Planning and plan vs actual: schedule upload, voice weekly plans, day-by-day comparison', 'Delay and lag tracking: slippage, PPC, schedule and cost performance, forecast finish', 'Comprehensive DPR tied to the weekly plan, with work marked on drawings', 'Detailed DLR: team-wise attendance, trends, OT and exceptions', 'Quality and safety: inspections, snags, RFIs and non-conformities', 'RFQ and quote comparison', 'Branded, client-ready PDFs', 'Full Brik assistant', 'Management dashboard', 'Priority support']],
  ['Enterprise', 'Custom setup', 'For large real estate developers and general contractors.', 'On request', '', 'Pilot available on request', 'Enquire now', '#book-a-demo', ['Unlimited projects and users', 'Brik Vision, as it becomes available (in development)', 'AI search across specs, method statements and approvals; minutes to action items', 'AI verification and risk: cross-checks against drawings, POs, deliveries, inspections and schedule', 'Quality systems: ITP library, NCR register, drawing revision control', 'Labour compliance: worker master, camera attendance, PF/ESI checks', 'Material control: long-lead alerts, specification checks, supplier performance', 'Custom AI workflows, report formats and ERP, accounting and camera integrations', 'SSO, advanced roles and data controls', 'Dedicated implementation team, on-site training, SLA-backed support']],
];
const CURS = [['INR', 'Indian rupee', 1, '₹', 'excl. 18% GST'], ['AED', 'UAE dirham', 0.03968, 'AED ', 'excl. VAT'], ['SGD', 'Singapore dollar', 0.0139, 'S$', 'excl. GST'], ['LKR', 'Sri Lankan rupee', 3.30, 'Rs ', 'excl. taxes'], ['USD', 'US dollar', 0.010805, '$', 'excl. taxes'], ['SAR', 'Saudi riyal', 0.04052, 'SAR ', 'excl. VAT'], ['QAR', 'Qatari riyal', 0.03933, 'QAR ', 'excl. taxes'], ['OMR', 'Omani rial', 0.004155, 'OMR ', 'excl. VAT'], ['KWD', 'Kuwaiti dinar', 0.003317, 'KWD ', 'excl. taxes'], ['BHD', 'Bahraini dinar', 0.004063, 'BHD ', 'excl. VAT'], ['MYR', 'Malaysian ringgit', 0.0454, 'RM ', 'excl. SST'], ['GBP', 'British pound', 0.008303, '£', 'excl. VAT'], ['EUR', 'Euro', 0.009952, '€', 'excl. VAT'], ['AUD', 'Australian dollar', 0.016335, 'A$', 'excl. GST'], ['CAD', 'Canadian dollar', 0.015421, 'C$', 'excl. taxes'], ['NZD', 'New Zealand dollar', 0.0185, 'NZ$', 'excl. GST']];
const PRICE_PLANS = [
  ['Standard', 'For site and office teams', 14999, 'Up to 15 users', ['Dashboard and Brik, your AI assistant', 'Site and Office group chats', 'DPR, DLR and weekly plan, by voice', 'Tasks, inspections, issues, snags and RFI', 'Indent, PR, RFQ, PO, GRN and store', 'Labour teams, labour bills and attendance', 'Drawings, work schedule and BOQ', 'Plan vs actual, progress and cost tracking', 'Finance, roles and permissions', 'Reports as PDF to download and share']],
  ['Professional', 'Adds contractors and clients', 34999, 'Up to 30 users · 3 contractors', ['Everything in Standard', '3 contractors with their own login', 'Contractor Brik: chases each contractor daily and reports to you', 'Contractor submittals, transmittals, RFIs and NCRs', 'Contractor RA bills and scorecards', 'Client portal for your client', 'Client Brik: daily updates, answers your client for you', 'Client submittals, transmittals and approvals', 'Client package included: WhatsApp and Brikmail']],
  ['Enterprise', 'For large developers and contractors', 0, 'Custom users and contractors', ['Everything in Professional', 'Contractors and clients without limit', 'All projects in one view', 'Several companies, one account', 'Dedicated onboarding and support']],
];
const pAmt = (inr, cls = '') => `<span class="pamt ${cls}" data-inr="${inr}">₹${inr.toLocaleString('en-IN')}</span>`;
P.pricing = () => `
<section class="hero" style="padding-bottom:30px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Pricing</p><h1 class="d1 rv dl1">Plans for every project.</h1><p class="lead rv dl2">Every plan includes Brik, your AI assistant. Talk to our sales team for pricing for your projects.</p></div></div></section>
<section class="sec-sm" style="padding-top:20px"><div class="wrap"><div class="plans pr-plans" data-pricing>${PRICE_PLANS.map((p, i) => `<div class="plan ${i === 1 ? 'hi' : ''} rv dl${i}"><div class="top"><h3 class="h4" style="font-size:26px">${p[0]}</h3>${i === 1 ? '<span class="chip" style="background:#2A2A30;color:#fff">Most popular</span>' : ''}</div><p class="muted" style="margin-top:10px;font-size:15px">${p[1]}</p>
<div class="price pr-req">Price on request</div><p class="pr-note">${i === 2 ? 'Tailored to your company' : 'Per project · talk to sales for a quote'}</p>
<p class="pr-users">${p[3]}</p><ul>${p[4].map(f => `<li>${f}</li>`).join('')}</ul>
<a class="btn ${i === 1 ? 'btn-p' : 'btn-s'}" href="${i === 2 ? '/book-a-demo' : '/book-a-demo'}" ${i === 1 ? 'style="background:#fff;color:#000"' : ''}>Talk to sales</a></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap">${head('Add-ons and packs', 'Grow as your projects grow.', 'Add what a project needs, when it needs it.', 'center')}
<div class="g3 pr-adds">${[['users', 'Extra user', 1499, '/ user / month', 'Add team members beyond your plan.'], ['hat', 'Extra contractor', 4999, '/ contractor / month', 'Give another contractor their own login and Contractor Brik.'], ['ai', 'Brik credits', 1999, '/ 500 credits, one time', 'Extra AI credits for one project.'], ['cam', 'Photo checks', 2999, '/ 100 checks, one time', 'AI checks on site photos for one project.']].map((a, i) => `<div class="box rv dl${i % 3}"><span class="ico">${ic(a[0])}</span><h3>${a[1]}</h3><div class="pr-add"><small>${a[3].replace('/ ', 'Per ')}</small></div><p>${a[4]}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap narrow">${head('FAQs', 'Before you get started.', '')}${faq([['How is Brikito priced?', 'Per project. Pricing depends on your plan, team size and projects. Talk to our sales team for a quote.'], ['Is there a free trial?', 'Yes. Start with a free trial, then choose the plan and the projects you want to pay for.'], ['What if I am outside India?', 'Yes. Brikito serves India, UAE, Singapore and Sri Lanka. Your quote is prepared in your currency, with taxes for your country.'], ['Can I change plans later?', 'Yes. Nothing changes until you confirm the change, and nothing is deleted when you change plan.'], ['Does the AI create anything without us?', 'No. Brik drafts; a person always confirms.']])}</div></section>
${cta('Ready to run your sites from one app?', 'Talk to our sales team about your projects.', ['book-a-demo', 'Talk to sales'], ['brik-agents', 'Explore Brik Agents'])}`;
P.about = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Construction made simple</p><h1 class="d1 rv dl1">We’re building the operating system for construction.</h1><div class="btns rv dl2" style="justify-content:center">${go('book-a-demo', 'Talk to our team')}<a class="btn btn-s" href="#founder" data-scroll="founder">Meet the founder</a></div></div></div></section>
<section class="sec-sm"><div class="wrap"><div class="stats">${[['1', 'app in place of WhatsApp, registers, drawings, email and Excel'], ['3', 'products: Brik Agents, Brik Vision and Brik Robotics, on one platform'], ['7', 'Indian languages crews can speak or type in'], ['2026', 'pilot on live residential, metro and logistics sites']].map((s, i) => `<div class="stat rv dl${i}"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Our story</p><h2 class="d2 rv">Construction runs on chat. Its software never did.</h2><p class="lead rv">Site work is spread across WhatsApp groups, paper registers, drawing folders, email and spreadsheets. Most construction software fails for one reason: the site never adopts it. Brikito is simple enough for the crew, and Brikito structures everything for the office.</p></div>
<div class="mascot zoom"><span class="mglow" aria-hidden="true"></span><img src="/img/brik-o.webp" alt="Brik, the Brikito mascot"><span class="mshadow" aria-hidden="true"></span></div></div></div></section>
<section class="sec"><div class="wrap"><div class="g2">
<div class="box rv" style="background:var(--alt);border:0;padding:44px"><p class="eyebrow">Our mission</p><h3 class="d3" style="margin:0">Make construction simple to run, for every site team.</h3></div>
<div class="box rv dl1" style="background:#00081A;color:#fff;border:0;padding:44px"><p class="eyebrow" style="color:#8E8E95">Our vision</p><h3 class="d3" style="margin:0">The AI operating system for real estate development.</h3></div></div></div></section>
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
  return `<div class="cov" style="background:${dk ? '#00081A' : 'var(--alt)'};display:flex;align-items:center;justify-content:center">${ic(pat, 44, dk ? '#fff' : '#00081A', 1.3)}<span style="position:absolute;left:18px;bottom:14px;font-size:12px;font-weight:600;color:${dk ? '#8E8E95' : 'var(--muted)'}">${cat}</span></div>`;
};
const JIMG = {"blog-ai-assistant-for-site-engineers": "/images/blog/photo-seven-site-updates.jpg", "blog-ai-cctv-construction-site-monitoring": "/images/blog/photo-ai-cctv-construction-site-monitoring.jpg", "blog-ai-construction-site-chat": "/images/blog/photo-ai-construction-site-chat.jpg", "blog-ai-construction-software-india": "/images/blog/photo-ai-construction-software-india.jpg", "blog-ai-construction-software-uae-singapore": "/images/blog/photo-ai-construction-software-uae-singapore.jpg", "blog-ai-construction": "/images/blog/photo-ai-construction.jpg", "blog-ai-operating-system-for-construction": "/images/blog/photo-ai-operating-system-for-construction.jpg", "blog-ai-ppe-detection": "/images/blog/photo-ppe-for-construction.jpg", "blog-best-ai-construction-management-software": "/images/blog/photo-best-ai-construction-management-software.jpg", "blog-boq-cost-overruns": "/images/blog/photo-boq-cost-overruns.jpg", "blog-boq-format-excel": "/images/blog/photo-boq-format-excel.jpg", "blog-building-construction-process": "/images/blog/photo-building-construction-process.jpg", "blog-causes-of-delays-in-construction": "/images/blog/photo-causes-of-delays-in-construction.jpg", "blog-construction-cost-chennai": "/images/blog/photo-construction-cost-chennai.jpg", "blog-construction-cost-control": "/images/blog/photo-construction-cost-control.jpg", "blog-construction-cost-per-sq-ft-india": "/images/blog/photo-construction-cost-per-sq-ft-india.jpg", "blog-construction-document-control": "/images/blog/photo-construction-document-control.jpg", "blog-construction-information-management": "/images/blog/photo-construction-information-management.jpg", "blog-construction-labour-management": "/images/blog/photo-construction-labour-management.jpg", "blog-construction-management-software": "/images/blog/photo-construction-management-software.jpg", "blog-construction-market-guide": "/images/blog/photo-construction-market-guide.jpg", "blog-construction-material-management": "/images/blog/photo-construction-material-management.jpg", "blog-construction-scheduling": "/images/blog/photo-construction-scheduling.jpg", "blog-construction-site-communication": "/images/blog/photo-construction-site-communication.jpg", "blog-construction-site-documentation": "/images/blog/photo-construction-site-documentation.jpg", "blog-construction-site-safety-and-quality": "/images/blog/photo-construction-site-safety-and-quality.jpg", "blog-construction-whatsapp-groups": "/images/blog/photo-construction-whatsapp-groups.jpg", "blog-daily-labour-report-construction": "/images/blog/photo-daily-labour-report-construction.jpg", "blog-daily-progress-report-construction": "/images/blog/photo-daily-progress-report-construction.jpg", "blog-drawing-revisions": "/images/blog/photo-drawing-revisions.jpg", "blog-grn-in-construction": "/images/blog/photo-grn-in-construction.jpg", "blog-how-to-prepare-boq": "/images/blog/photo-how-to-prepare-boq.jpg", "blog-labour-attendance-construction-site": "/images/blog/photo-labour-attendance-construction-site.jpg", "blog-material-indent-construction": "/images/blog/photo-material-indent-construction.jpg", "blog-material-indent-format": "/images/blog/photo-material-indent-format.jpg", "blog-ppe-for-construction": "/images/blog/photo-ppe-for-construction.jpg", "blog-real-estate-development-process": "/images/blog/photo-real-estate-development-process.jpg", "blog-recover-delayed-construction-project": "/images/blog/photo-recover-delayed-construction-project.jpg", "blog-rework-coordination": "/images/blog/photo-rework-coordination.jpg", "blog-selfie-attendance-construction": "/images/blog/photo-labour-attendance-construction-site.jpg", "blog-seven-site-updates": "/images/blog/photo-seven-site-updates.jpg", "blog-stages-of-house-construction": "/images/blog/photo-stages-of-house-construction.jpg", "blog-subcontractor-management": "/images/blog/photo-subcontractor-management.jpg", "blog-types-of-foundation": "/images/blog/photo-types-of-foundation.jpg", "blog-where-time-goes": "/images/blog/photo-where-time-goes.jpg"};
const JCOV = (t, cat, i, slug) => {
  if (JIMG[slug]) return `<div class="jcov jimg"><img src="${JIMG[slug]}" alt="" loading="lazy" decoding="async"></div>`;
  const short = t.split(/[:(]/)[0].replace(/\s+\d{4}$/, '').trim();
  const g = [['#1154BA', '#4F86D9'], ['#4F86D9', '#1154BA'], ['#1154BA', '#78A8F2'], ['#2B6FF0', '#47C1FF']][i % 4];
  return `<div class="jcov" style="--g1:${g[0]};--g2:${g[1]}"><span class="jc-glow"></span><span class="jc-grid"></span><span class="jc-top"><i></i>${cat}</span><b class="jc-t${short.length > 44 ? ' sm' : short.length > 30 ? ' md' : ''}">${short}</b><span class="jc-bot">${logo(16, 'white')}Brikito Journal</span></div>`;
};
P.journal = () => `
<section class="hero jr-hero"><div class="wrap"><div class="copy"><span class="jr-pill rv">${ic('doc', 15)}The Brikito Journal</span><h1 class="d1 rv dl1">Better projects start with better information.</h1><p class="lead rv dl2">Practical ideas on site coordination, cost control, construction technology and AI, for people who plan, build and manage projects.</p>
<label class="jr-search rv dl3">${ic('search', 20, '#6B6B73', 1.8)}<input type="search" placeholder="Search articles" aria-label="Search articles" data-q></label></div></div></section>
<section class="sec-sm jr-list"><div class="wrap">
<h2 class="jr-h">Browse by category</h2>
<div class="filters jr-cats" data-filters>${['All stories', 'Site management', 'Cost control', 'Technology & AI', 'Planning & workflow'].map((f, i) => `<button class="${i ? '' : 'on'}" data-f="${f}">${f}</button>`).join('')}</div>
<a class="post jr-feat rv" href="/blog-construction-information-management">${JCOV('Information, not communication', 'Editor’s pick', 0, 'blog-construction-information-management')}<div class="bd"><div class="jr-meta"><span>Project management</span><span>8 min</span></div><h3>Your construction project doesn’t have a communication problem. It has an information problem.</h3><p>Updates scattered across chats, calls, spreadsheets and drawings cost teams their context. How to spot the gaps, and bring project information together.</p></div></a>
<div class="posts" data-posts>${POSTS.map((p, i) => `<a class="post rv dl${i % 3}" href="/${SLUGS[i]}" data-cat="${p[1]}" data-t="${p[0].toLowerCase()} ${p[4].toLowerCase()}">${JCOV(p[0], p[1], i, SLUGS[i])}<div class="bd"><div class="jr-meta"><span>${p[1]}</span><span>${p[2]} min</span></div><h3>${p[0]}</h3><p>${p[4]}</p></div></a>`).join('')}</div><nav class="pager" data-pager aria-label="Journal pages"></nav>
<p class="center muted" data-empty style="display:none;margin-top:30px">No articles match that search. Try a different keyword or category.</p></div></section>
${cta('Put better information to work.', 'See how Brikito turns site chat into records, reports and decisions.')}`;

P['book-a-demo'] = () => `
<section class="hero dm-hero" style="padding-bottom:40px"><div class="wrap"><div class="split" style="align-items:start">
<div class="dm-intro"><p class="eyebrow rv">A closer look at Brikito</p><h1 class="d2 rv dl1">See what your team can do with everything connected.</h1>
<p class="lead rv dl2">A 45-minute session. We set your team up on one live project, with site chat, Brik and reports running the same day.</p>
<ul class="list rv dl3 dm-hide"><li>${ic('layers')}<span><b>Start with your workflow.</b> We tailor the walkthrough to how your sites run today.</span></li><li>${ic('bolt')}<span><b>See Brikito in action.</b> Messages turning into indents, reports and approvals.</span></li><li>${ic('chat')}<span><b>Get your questions answered.</b> No pressure, no obligation.</span></li></ul>
<div class="rv dm-hide" style="display:flex;gap:16px;align-items:center;margin-top:38px;padding-top:28px;border-top:1px solid var(--line)"><img src="/img/brik-head-v2.webp" alt="" style="width:56px;height:56px;border-radius:50%;flex:none"><p class="muted" style="font-size:15px">Brik will be in the demo too. Ask it anything about the sample project.</p></div></div>
<form class="form rv dl2" id="demoRequestForm" data-form novalidate><h2 class="full h4" style="font-size:26px">Let’s find the right fit.</h2><p class="full muted" style="margin-top:-6px;font-size:15px">Four quick details. Our team will reply within one working day.</p><div class="hp" aria-hidden="true"><label for="website">Website</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div><input type="hidden" name="lastName" value=""><label class="full">Your name<input id="firstName" name="firstName" required autocomplete="name"></label><label>Email<input type="email" id="workEmail" name="workEmail" autocomplete="email" placeholder="you@company.com"></label><label>Or WhatsApp<input type="tel" id="whatsapp" name="whatsapp" autocomplete="tel" inputmode="tel" placeholder="+91 98765 43210"></label><p class="full hint" id="contactHint">Give us an email or a WhatsApp number, whichever you prefer.</p><label>Company<input id="company" name="company" required autocomplete="organization"></label><label>Your role<select id="role" name="role" required><option value="">Select</option><option>Developer / Real Estate Owner</option><option>Contractor</option><option>PMC / Consultant</option><option>Project Manager</option><option>Site Engineer</option><option>Architect / Designer</option><option>Other</option></select></label><label class="full" id="otherRoleField" hidden>Please specify your role<input id="otherRole" name="otherRole" autocomplete="organization-title"></label><details class="full more" id="moreDetails"><summary>Add more details <span class="opt">(optional)</span></summary><div class="more-in"><label>Team size<select id="teamSize" name="teamSize"><option value="">Select</option><option>1–10</option><option>11–50</option><option>51–200</option><option>201–500</option><option>500+</option></select></label><label>Country / region<select id="region" name="region"><option value="">Select</option><option>India</option><option>Sri Lanka</option><option>United Arab Emirates</option><option>Singapore</option><option>Other</option></select></label><label class="full" id="otherRegionField" hidden>Please specify your country / region<input id="otherRegion" name="otherRegion" autocomplete="country-name"></label><label class="full">What would you like to improve?<textarea id="challenge" name="challenge" placeholder="Material tracking, daily reports, contractor oversight…"></textarea></label></div></details><button class="btn btn-p full" type="submit" style="justify-content:center">Request my demo</button><button class="btn btn-s full wa-alt" type="button" data-wa-direct style="justify-content:center"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>Prefer WhatsApp? Chat with us</button><p class="full form-msg" id="formMessage" role="status" aria-live="polite"></p><p class="full note">By submitting, you agree Brikito may contact you about your request. See our <a class="link" href="/privacy">privacy policy</a>.</p></form>
<ul class="list dm-mob"><li>${ic('layers')}<span><b>Start with your workflow.</b> We tailor the walkthrough to how your sites run today.</span></li><li>${ic('bolt')}<span><b>See Brikito in action.</b> Messages turning into indents, reports and approvals.</span></li><li>${ic('chat')}<span><b>Get your questions answered.</b> No pressure, no obligation.</span></li></ul>
</div></div></section>
<section class="sec alt"><div class="wrap">${head('A connected workspace', 'Less switching between tools. More clarity across the work.', '', 'center')}${boxes([['chat', 'Communication', 'Site chat, DMs, meetings and mail in one place.'], ['ai', 'Intelligence', 'Brik answers, drafts and flags from live data.'], ['dash', 'Visibility', 'Progress, manpower and materials, live.'], ['doc', 'Documents', 'Reports and drawings, current and searchable.']], 'g4')}</div></section>`;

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
const CXV_ = () => ({
  'Plan versus actual': fxBox('Tower B · <b>Week 37</b>', `<div class="fx-kpi"><div><small>Planned</small><b>48%</b></div><div><small>Actual</small><b>46.2%</b></div><div><small>Slip</small><b>3 d</b></div></div><div class="fx-bar"><i style="width:46%"></i></div>`),
  'Project controls': fxBox('Needs attention', `${fxR('MS', 'ind', 'L8 slab pour', 'Milestone · 22 Dec', 'At risk', 'sub')}${fxR('DEP', 'po', 'Waterproofing · Block B', 'Waiting on plumbing', 'Blocked', 'pend')}`),
  'BOQ and reconciliation': fxBox('Cement · <b>OPC 53</b>', `<div class="fx-r"><div><b>BOQ</b><small>4,200 bags</small></div></div><div class="fx-r"><div><b>Received</b><small>2,940 bags</small></div><em class="sp raised">70%</em></div><div class="fx-r"><div><b>Consumed</b><small>2,812 bags</small></div><em class="sp sub">Matches</em></div>`),
  'Operational analytics': fxBox('This week', `<div class="fx-bars">${[62, 74, 70, 88, 81, 58].map((h, k) => `<i style="height:${h}%"${k === 3 ? ' class="p"' : ''}></i>`).join('')}</div><div class="fx-r"><div><b>97 of 102 on site</b><small>Today · all contractors</small></div></div>`),
  'Brik Agents at work': fxBox('', `${fxU('Priya S · Project manager', 'Send me this week’s progress report.')}${fxB('Weekly report for Tower B is ready. PDF attached.')}`),
  'One connected platform': fxBox('Connected', `<div class="fx-chk"><span class="ok">✓</span>Brikito App · site chat</div><div class="fx-chk"><span class="ok">✓</span>Brik Agents</div><div class="fx-chk"><span class="wt">…</span>Brik Vision<em class="sp sub">Coming</em></div>`),
});
const cboxes = items => `<div class="g3 fx-grid">${items.map((it, i) => `<div class="fx rv dl${i % 3}"><div class="fx-vis t${i % 6}">${CXV_()[it[1]] || ''}</div><div class="fx-body"><h3>${it[1]}</h3><p>${it[2]}</p></div></div>`).join('')}</div>`;
P.console = () => `
<section class="hero" style="padding-bottom:30px"><div class="wrap"><div class="copy">
<div class="rv">${status('live')}</div>
<p class="eyebrow rv" style="margin-top:22px">Brikito Console</p><h1 class="d1 rv dl1">Your construction.<br>In command.</h1>
<p class="lead rv dl2">A central workspace for project managers, administrators and leadership. See the full picture, understand what needs attention and make informed decisions.</p>
<div class="btns rv dl3" style="justify-content:center">${go('book-a-demo', 'Request a demo')}<a class="btn btn-s" href="/notify">Sign in</a></div></div>
<div class="zoom" style="margin-top:70px">${laptop('console-home', 'Brikito Console home: Skyline Residency Tower B, day 258, 46.2% done, 97 of 102 on site')}</div></div></section>
<section class="sec"><div class="wrap">${head('Inside the Console', 'Where your project comes together.', 'Four workspaces your team opens every day, all fed by the same site chat.', 'center')}
<div class="tiles cs-tiles ag-tiles" data-tilt>${[
  ['console-chat', 'chat', 'Chat', 'The site chat, inside the Console.', 'Every group, every subcontractor and the client in one inbox.', 1],
  ['console-status', 'doc', 'Status', 'Every record. One list.', 'DPRs, tasks, indents, inspections and NCRs, filterable in a click.', 0],
  ['console-labour', 'users', 'Labour', 'Today’s manpower, signed off.', 'Committed vs actual, team by team and trade by trade.', 0],
  ['console-subs', 'layers', 'Subcontractors', 'Every subcontractor, one workspace.', 'Submittals, transmittals, RA bills and whose turn it is.', 1],
].map(t => `<div class="tile${t[5] ? ' dk' : ''} rv"><span class="chip"><span class="ico-s">${ic(t[1], 14, '#fff', 2)}</span>${t[2]}</span><h3>${t[3]}</h3><p class="muted">${t[4]}</p><div class="vis"><div class="cs-shot" style="background-image:url(/img/${t[0]}.webp)" role="img" aria-label="Brikito Console · ${t[2]}"></div></div></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap">${head('Project control', 'See the full picture. Act on what needs attention.', '', 'center')}
${cboxes([['dash', 'Plan versus actual', 'Track schedule performance, progress curves, planned and actual activities and deviations.'], ['flag', 'Project controls', 'Review delays, dependencies, milestones, upcoming work and outstanding responsibilities.'], ['layers', 'BOQ and reconciliation', 'Work with quantities, BOQ records, material reconciliation and related authorised project insights.'], ['users', 'Operational analytics', 'Review labour, procurement, materials, contractors, quality, safety and authorised financial information.'], ['agent', 'Brik Agents at work', 'Ask questions, prepare reports, manage workflows and coordinate approvals from the same workspace.'], ['link', 'One connected platform', 'Access project information and future integrated Vision and Robotics insights as capabilities become available.']])}</div></section>
<section class="sec"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">Two platforms</p><h2 class="d2 rv">Two platforms. One connected intelligence.</h2><p class="lead rv">Brikito Console for project control. Brikito App for conversations, coordination and execution.</p><div class="btns rv">${go('brikito-app', 'See the mobile app', 'btn btn-s')}</div></div>
<div class="zoom" style="display:flex;justify-content:center">${heroPhone}</div></div></div></section>
${cta('Your construction. In command.', 'See the Brikito Console running one live project, with your team and your real records.', ['book-a-demo', 'Request a demo'], ['brikito-app', 'Brikito App'])}`;


// ---------------- new product pages (Brik Agents, Brik Robotics, Brikito App, Solutions) ----------------
const fxL = (w, c = '') => `<i class="fx-l ${c}" style="width:${w}%"></i>`;
const fxAv = (t, bg) => `<span class="fx-av" style="background:${bg}">${t}</span>`;
const fxTog = on => `<span class="fx-tog${on ? ' on' : ''}"><i></i></span>`;
const fxChk = (k) => `<span class="fx-ck ${k}">${k === 'ok' ? '✓' : k === 'no' ? '✕' : ''}</span>`;
const FACE = '<img class="fx-face" src="/img/brik-head-v2.webp" alt="">';
const fxB = t => `<div class="fx-m b">${FACE}<div><small>Brik AI</small><p>${t}</p></div></div>`;
const fxU = (n, t) => `<div class="fx-m u"><div><small>${n}</small><p>${t}</p></div></div>`;
const fxR = (tb, cls, t, sub, st, sc) => `<div class="fx-r"><i class="tb ${cls}">${tb}</i><div><b>${t}</b><small>${sub}</small></div>${st ? `<em class="sp ${sc}">${st}</em>` : ''}</div>`;
const fxBox = (h, body, w = 84) => `<div class="fx-app" style="width:${w}%">${h ? `<div class="fx-ah">${h}</div>` : ''}${body}</div>`;
const FXV = {
  'Talk. Don’t type forms.': fxBox('', `<div class="fx-m u"><div><small>Ramesh K · Site engineer</small><p class="fx-voice">${Array.from({ length: 16 }, (_, k) => `<i style="height:${[5, 10, 14, 8, 16, 11, 6, 13, 17, 9, 7, 14, 10, 5, 12, 8][k]}px"></i>`).join('')}<span>0:14</span></p></div></div>${fxB('DPR-258 drafted for your review.')}`),
  'Agents that work together': fxBox('', `${fxU('Priya S · Project manager', 'Ask Ramesh to check the L5 shuttering.')}${fxB('Assigned to <b>Ramesh K</b>. I’ll follow up at 4 pm.')}`),
  'Stay ahead of your day': fxBox('Today · <b>3 waiting on you</b>', `${fxR('IND', 'ind', 'OPC53 cement, 50 bags', 'Raised by Ramesh K', 'Approve', 'raised')}${fxR('WP', 'dpr', 'Weekly plan · Tower B', 'Due 5:00 pm', 'Due', 'sub')}${fxR('Q', 'po', 'Client question · Floor 7', 'From Mr. Rao', 'Reply', 'pend')}`),
  'Ask deeper questions': fxBox('', `${fxU('Priya S', 'Why is Tower B 9 days late?')}${fxB('L5 masonry averaged 18 of 22 workers this week, and two cement deliveries slipped.')}`),
  'Follow up automatically': fxBox('Follow-ups', `<div class="fx-r"><i class="tb dpr">DLR</i><div><b>Velan Electricals</b><small>Today’s DLR missing</small></div><em class="sp raised">Reminded</em></div><div class="fx-r"><i class="tb ind">RFI</i><div><b>RFI-014 · Column C4</b><small>No answer for 3 days</small></div><em class="sp sub">Escalated</em></div>`),
  'You stay in control': fxBox('Waiting on you', `${fxR('IND', 'ind', 'OPC53 cement, 50 bags', 'Drafted by Brik · IND-2248', '', '')}<div class="fx-acts"><i>Change</i><i class="pr">Approve</i></div>`),
  'Start the day informed': fxBox('Velan Electricals · <b>Today</b>', `${fxB('Good morning Velan. Today: L7 conduit work. How many on site?')}${fxU('Velan R · Contractor', '22 workers. Starting now.')}`),
  'Track actual execution': fxBox('', `<div class="fx-ph"><span style="background-image:url(/img/cam-real-activity.webp)"></span><span style="background-image:url(/img/cam-real-zone.webp)"></span><span class="more">+12</span></div>${fxR('DPR', 'dpr', 'Plinth beam concreting, M25', 'Arun Kumar · 14 photos', 'Submitted', 'sub')}`),
  'Coordinate the office': fxBox('Records', `${fxR('PO', 'po', 'Demo Cement Traders', 'PO-1 · Created by John', 'Pending', 'pend')}${fxR('RFI', 'ind', 'RFI-014 · Column C4', 'Waiting on consultant', 'Open', 'sub')}${fxR('NCR', 'lb', 'NCR-009 · Podium leak', 'KP Waterproofing', 'Updated', 'raised')}`),
  'Turn chat into records': fxBox('', `${fxU('Suresh · Contractor', 'Need 40 bags cement for L6 tomorrow.')}${fxR('IND', 'ind', 'Cement, 40 bags', 'Created by Brik from chat', 'Raised', 'raised')}`),
  'Chase intelligently': fxBox('Velan Electricals', `<div class="fx-chk"><span class="ok">✓</span>Labour report received</div><div class="fx-chk"><span class="ok">✓</span>Site photos received</div><div class="fx-chk"><span class="wt">!</span>Material list missing<em class="sp sub">Reminded</em></div>`),
  'See the bigger picture': fxBox('Skyline Residency · <b>Tower B</b>', `<div class="fx-kpi"><div><small>Work done</small><b>46.2%</b></div><div><small>Plan</small><b>48.5%</b></div><div><small>On site</small><b>97/102</b></div></div><div class="fx-bar"><i style="width:46%"></i></div>`),
  'Daily progress, clearly': fxBox('Client Group · <b>Today</b>', `${fxB('<b>Floor 7 slab is 70% done.</b> 3 approved photos attached.')}<div class="fx-ph sm"><span style="background-image:url(/img/cam-real-occupancy.webp)"></span><span style="background-image:url(/img/cam-real-activity.webp)"></span><span style="background-image:url(/img/cam-real-zone.webp)"></span></div>`),
  'Answers without the wait': fxBox('', `${fxU('Mr. Rao · Client', 'When is the Floor 7 pour?')}${fxB('Planned for Thursday, 7:30 am, subject to the cover check.')}`),
  'Submissions in one place': fxBox('Shared with client', `${fxR('DWG', 'po', 'S-205 Rev D · Slab L7', 'Structural drawing', 'Approved', 'sub')}${fxR('PDF', 'lb', 'Tile samples · Lobby', 'Material submission', 'Review', 'pend')}`),
  'Decisions made easier': fxBox('', `${fxB('Mr. Rao, please choose the lobby tile: <b>Option A</b> or <b>Option B</b>.')}<div class="fx-acts"><i>Option A</i><i class="pr">Option B</i></div>`),
  'Protect your information': fxBox('Client view', `${fxR('DPR', 'dpr', 'Progress · Floor 7', 'Shared with client', 'Shared', 'sub')}<div class="fx-r lock"><i class="tb lb">₹</i><div><b>Labour rates · wages</b><small>Internal only</small></div><em class="sp pend">Hidden</em></div>`),
  'Build trust every day': fxBox('', `${fxU('Mr. Rao · Client', 'Thank you, the weekly updates really help.')}${fxB('Glad to help. Next update on Saturday.')}`),
};
const fboxes = items => `<div class="g3 fx-grid">${items.map((it, i) => `<div class="fx rv dl${i % 3}"><div class="fx-vis t${i % 6}">${FXV[it[1]] || ''}</div><div class="fx-body"><h3>${it[1]}</h3><p>${it[2]}</p></div></div>`).join('')}</div>`;
const BH_ROWS = [["users", "#1154BA", "Your site engineer says", "“We need 50 bags of cement by Friday.”", "mic", "box", "#D97706", "Cement order prepared", "Sent to the project manager to approve", "Your team asks. Brik prepares the order."], ["hat", "#D97706", "Your contractor says", "“22 workers on site today.”", "cam", "users", "#16A34A", "Attendance recorded", "Daily report updated automatically", "Your contractor updates. Brik records it."], ["eye", "#0F766E", "Your client asks", "“How is Floor 7 going?”", "chat", "doc", "#0284C7", "Client answered", "Progress and photos shared, after your approval", "Your client asks. Brik answers for you."]];
P['brik-agents'] = () => `
<section class="hero bh"><div class="wrap">
<div class="bh-copy"><div class="rv">${status('agents')}</div><p class="eyebrow rv" style="margin-top:20px">Brik Agents</p>
<h1 class="d1 rv dl1">Powerful AI agents.<br>Built for construction.</h1>
<p class="lead rv dl2">Talk to Brik like you talk to a colleague. Brik does the paperwork and the follow-ups. You just approve.</p>
<div class="btns rv dl3">${go('book-a-demo', 'Request a demo')}<a class="btn btn-s" href="#team" data-scroll="team">Explore the agents</a></div></div>
<div class="bh-stage rv" data-bh>
<div class="bh-cap" aria-live="polite">${BH_ROWS.map((r, i) => `<span data-row="${i}">${r[9]}</span>`).join('')}</div><div class="bh-dots">${BH_ROWS.map((r, i) => `<button type="button" data-go="${i}" aria-label="Example ${i + 1}"></button>`).join('')}</div>
${BH_ROWS.map((r, i) => `<div class="bh-in" data-row="${i}" style="grid-row:${i + 2}"><span class="bh-av" style="background:${r[1]}">${ic(r[0], 16, '#fff', 2)}</span><div><small>${r[2]}</small><p>${r[3]}</p></div><span class="bh-kind">${ic(r[4], 13, '#6E6E73', 2)}</span></div>
<div class="bh-line in" data-row="${i}" style="grid-row:${i + 2}"><i></i></div>
<div class="bh-line out" data-row="${i}" style="grid-row:${i + 2}"><i></i></div>
<div class="bh-out" data-row="${i}" style="grid-row:${i + 2}"><span class="bh-oi" style="background:${r[6]}1a;color:${r[6]}">${ic(r[5], 16, r[6], 2)}</span><div><b>${r[7]}</b><small>${r[8]}</small></div><span class="bh-ok">${ic('check', 13, '#fff', 3)}</span></div>`).join('')}
<div class="bh-brik"><span class="bh-ring"></span><img src="/img/brik-o.webp" alt="Brik, the Brikito AI agent" width="876" height="1385"><span class="bh-think"><i></i><i></i><i></i></span></div>
</div>
<div class="bh-steps rv">${[['1', 'You talk', 'Type, send a voice note or a photo.'], ['2', 'Brik does the work', 'Orders, reports and reminders, done for you.'], ['3', 'You approve', 'Nothing goes out without you.']].map(s => `<div><span>${s[0]}</span><b>${s[1]}</b><p>${s[2]}</p></div>`).join('')}</div>
</div></section>
<section class="sec alt"><div class="wrap">${head('Three kinds of agents', 'One Brik for your team. One for each contractor. One for your client.', 'Ask, delegate, review and approve through the Brikito App or Console, according to your access.', 'center')}
<div class="tiles t3 ag-tiles" data-tilt>
<a class="tile dk rv" href="#team" data-scroll="team"><span class="chip"><span class="ico-s">${ic('users', 14, '#fff', 2)}</span>For your team</span><h3>Manage your team</h3><p class="muted">A personal AI agent for every team member. It knows what needs you and drafts the work.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="win" style="width:92%;max-width:440px;border-radius:18px 18px 0 0;background:#03112B;border-color:#2A2A30"><div class="seq" style="padding:18px;display:flex;flex-direction:column;gap:10px;font-size:13px"><div class="tw-u"><small class="tw dk">Priya S · Project manager</small><div class="msg me" style="align-self:flex-end;background:#2A2A30">What needs me today?</div></div><div class="tw-b"><img class="tw-face" src="/img/brik-head-v2.webp" alt=""><small class="tw dk">Brik AI</small></div><div class="msg" style="background:#031A40;color:#E5E5EA;max-width:100%"><b>3 things need you.</b> The weekly plan is due at 5 pm and masonry on L5 is short by 4.</div><div class="card-in" style="background:#031A40;border-color:#2A2A30;color:#fff"><div class="row"><b>Weekly plan · Tower B</b><span>Due 5 pm</span></div><div class="acts"><i style="background:#2A2A30;color:#fff">Later</i><i class="pr" style="background:#fff;color:#000">Review</i></div></div></div></div></div></a>
<a class="tile rv" href="#contractors" data-scroll="contractors"><span class="chip"><span class="ico-s">${ic('hat', 14, '#00081A', 2)}</span>For your contractors</span><h3>Manage your contractors</h3><p class="muted">Dedicated agents that collect daily updates and chase only what is missing.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="win" style="width:92%;max-width:440px;border-radius:18px 18px 0 0;"><div class="seq" style="padding:18px;display:flex;flex-direction:column;gap:10px;font-size:13px"><div class="tw-b"><img class="tw-face" src="/img/brik-head-v2.webp" alt=""><small class="tw">Brik AI</small></div><div class="msg" style="max-width:100%">Good morning Velan. How many workers on L7 today?</div><div class="tw-u"><small class="tw">Velan R · Contractor</small><div class="msg me" style="align-self:flex-end;">22 workers. Photo attached.</div></div><div class="card-in" style=""><div class="row"><b>Daily labour report · L7</b><span>22 workers</span></div><div class="acts"><i style="">Edit</i><i class="pr" style="">Send</i></div></div></div></div></div></a>
<a class="tile dk rv" href="#clients" data-scroll="clients"><span class="chip"><span class="ico-s">${ic('eye', 14, '#fff', 2)}</span>For your clients</span><h3>Keep your clients informed</h3><p class="muted">Reporting agents that share approved progress, plans and decisions.</p><span class="link">Learn more ${chev}</span>
<div class="vis"><div class="win" style="width:92%;max-width:440px;border-radius:18px 18px 0 0;background:#03112B;border-color:#2A2A30"><div class="seq" style="padding:18px;display:flex;flex-direction:column;gap:10px;font-size:13px"><div class="tw-u"><small class="tw dk">Mr. Rao · Client</small><div class="msg me" style="align-self:flex-end;background:#2A2A30">How is Floor 7 going?</div></div><div class="tw-b"><img class="tw-face" src="/img/brik-head-v2.webp" alt=""><small class="tw dk">Brik AI</small></div><div class="msg" style="background:#031A40;color:#E5E5EA;max-width:100%"><b>Floor 7 slab is 70% done.</b> The pour is planned for Thursday.</div><div class="card-in" style="background:#031A40;border-color:#2A2A30;color:#fff"><div class="row"><b>Weekly report · Approved</b><span>62% overall</span></div><div class="acts"><i style="background:#2A2A30;color:#fff">Photos</i><i class="pr" style="background:#fff;color:#000">View report</i></div></div></div></div></div></a>
</div>
<p class="rv" style="text-align:center;margin-top:44px;font-family:var(--ui);font-size:22px;font-weight:600;letter-spacing:-.01em">Less paperwork. Less chasing. More building.</p></div></section>
<section class="sec" id="team"><div class="wrap">${head('01 · Personal agents', 'An AI Chief of Staff for every team member.', 'Give your engineers, managers and office teams a personal Brik. Talk naturally, get answers, prepare work and coordinate with the right people.', 'center')}
${fboxes([['mic', 'Talk. Don’t type forms.', 'Describe what happened on site. Brik can prepare supported records, reports and documentation for review.'], ['link', 'Agents that work together', 'Coordinate assignments, relay relevant updates and follow up with responsible colleagues across the workspace.'], ['clock', 'Stay ahead of your day', 'See pending approvals, reminders, commitments, activities and important changes without searching every screen.'], ['search', 'Ask deeper questions', 'Investigate authorised schedules, records and documents. Get grounded answers and actionable summaries.'], ['send', 'Follow up automatically', 'Brik tracks outstanding responsibilities and reminds or escalates through the appropriate workflow.'], ['lock', 'You stay in control', 'Review drafts and approve actions wherever required. Existing permissions and business approvals stay intact.']])}</div></section>
<section class="sec alt" id="contractors"><div class="wrap">${head('02 · Contractor agents', 'Get the work done. Without the chasing.', 'Appoint a dedicated Brik to manage each contractor relationship on your behalf. Contractors can communicate through the App without adopting a second internal management system.', 'center')}
${fboxes([['clock', 'Start the day informed', 'Confirm planned activities, labour deployment, roll-call evidence and site readiness.'], ['cam', 'Track actual execution', 'Collect progress, photographs, delays and material requirements throughout the working day.'], ['doc', 'Coordinate the office', 'Follow up on bills, RFIs, documents, inspections, NCR responses and contractual commitments.'], ['chat', 'Turn chat into records', 'Prepare DPRs, DLRs and other supported cards from conversations. The contractor reviews and sends.'], ['flag', 'Chase intelligently', 'Ask only for missing information. Respect commitments, stop resolved reminders and escalate when necessary.'], ['dash', 'See the bigger picture', 'Give your team a consolidated view of reported progress, evidence, discrepancies and outstanding work.']])}</div></section>
<section class="sec" id="clients"><div class="wrap">${head('03 · Client reporting agents', 'Keep your clients in the picture.', 'Give clients a direct, professional communication channel. Brik represents your organisation, reports authorised information and helps coordinate timely decisions.', 'center')}
${fboxes([['dash', 'Daily progress, clearly', 'Share approved progress and labour summaries, relevant photographs and upcoming work plans.'], ['chat', 'Answers without the wait', 'Clients can ask about shared project information. Brik refers sensitive or unanswered questions to your team.'], ['draw', 'Submissions in one place', 'Share drawings, reports, material submissions, bills and other permitted records through established workflows.'], ['check', 'Decisions made easier', 'Highlight items awaiting review. Clients can respond to shared cards and communicate with your team.'], ['shield', 'Protect your information', 'Keep internal rates, wages, margins and private conversations confidential. Only disclose authorised content.'], ['users', 'Build trust every day', 'Explain verified progress and delays professionally. Never invent a favourable answer or unauthorised promise.']])}</div></section>
<section class="sec alt"><div class="wrap narrow">${head('', 'Brik Agents, answered.', '')}${faq([['What is an AI agent for construction?', 'An assistant that works with your project’s people, records and documents. It answers questions, prepares records and reports for review, and follows up on outstanding work.'], ['Do agents act on their own?', 'Brik prepares and coordinates. Your people review drafts and approve actions wherever required, and existing permissions and business approvals stay intact.'], ['Do contractors need another system?', 'No. Contractors communicate with their dedicated Brik through the Brikito App, without adopting a second internal management system.'], ['What do clients see?', 'Only what your organisation authorises. Internal rates, wages, margins and private conversations stay confidential.'], ['Where do I use Brik Agents?', 'In the Brikito App on your phone and the Brikito Console on a laptop, according to your access.']])}</div></section>
${explore('brik-agents')}${cta('Less paperwork. Less chasing. More building.', 'See your team, contractor and client agents working on one live project.', ['book-a-demo', 'Request a demo'], ['brikvision', 'Explore Brik Vision'])}`;

P['brik-robotics'] = () => `
<section class="hero rb-soon"><div class="wrap"><div class="copy">
<div class="rv">${status('future')}</div><p class="eyebrow rv" style="margin-top:22px">Brik Robotics</p>
<h1 class="d1 rv dl1">Coming soon.</h1>
<p class="lead rv dl2">We are building the future of construction. Brik Robotics will be revealed soon.</p>
<div class="robo soon rv dl2"><div class="robo-blur">${ic('robot', 220, '#1154BA', 1)}</div><span class="soon-tag"><i></i>Coming soon</span></div>
<div class="btns rv dl3" style="justify-content:center">${go('brik-agents', 'Explore Brik Agents')}${go('book-a-demo', 'Book a demo', 'btn btn-s')}</div>
</div></div></section>`;
const AXV_ = () => ({
  'Talk to your Brik': fxBox('', `${fxU('Ramesh K · Site engineer', 'How much cement is left in store?')}${fxB('134 bags. Enough for 2 days at today’s pace.')}`),
  'Communicate as a team': fxBox('Chats', `${fxR('SG', 'dpr', 'Site Group', 'Ramesh K: Slab photos shared', '3', 'raised')}${fxR('PG', 'po', 'Purchase Group', 'PO-118 approved', '', '')}${fxR('QG', 'ind', 'Quality Group', 'NCR-04 closed', '', '')}`),
  'Paperwork made easier': fxBox('', `<div class="fx-m u"><div><small>Ramesh K · Site engineer</small><p class="fx-voice">${Array.from({ length: 16 }, (_, k) => `<i style="height:${[5, 10, 14, 8, 16, 11, 6, 13, 17, 9, 7, 14, 10, 5, 12, 8][k]}px"></i>`).join('')}<span>0:12</span></p></div></div>${fxB('DPR-259 drafted from your voice note.')}`),
  'Stay on top of work': fxBox('Today · <b>3 pending</b>', `${fxR('WP', 'dpr', 'Weekly plan · Tower B', 'Due 5:00 pm', 'Due', 'sub')}${fxR('INS', 'ind', 'L5 shuttering check', 'Assigned by Priya S', 'Open', 'pend')}`),
  'Review and respond': fxBox('Waiting on you', `${fxR('IND', 'ind', 'OPC53 cement, 50 bags', 'Drafted by Brik · IND-2248', '', '')}<div class="fx-acts"><i>Change</i><i class="pr">Approve</i></div>`),
  'Connect external parties': fxBox('People', `<div class="fx-chk"><span class="ok">✓</span>Velan Electricals · contractor</div><div class="fx-chk"><span class="ok">✓</span>AquaFlow Plumbing · contractor</div><div class="fx-chk"><span class="ok">✓</span>Mr. Rao · client</div>`),
});
const aboxes = items => `<div class="g3 fx-grid">${items.map((it, i) => `<div class="fx rv dl${i % 3}"><div class="fx-vis t${i % 6}">${AXV_()[it[1]] || ''}</div><div class="fx-body"><h3>${it[1]}</h3><p>${it[2]}</p></div></div>`).join('')}</div>`;
P['brikito-app'] = () => `
<section class="hero"><div class="wrap"><div class="split">
<div><div class="rv">${status('live')}</div><p class="eyebrow rv" style="margin-top:22px">Brikito App</p><h1 class="d1 rv dl1" style="font-size:clamp(44px,6vw,80px)">Construction management. As simple as a conversation.</h1>
<p class="lead rv dl2">A compact, accessible mobile workspace for the people who make construction happen. From site engineers to managers, everyone can stay connected.</p>
<div class="btns rv dl3">${go('book-a-demo', 'Request a demo')}<a class="btn btn-s" href="/notify">Sign in</a></div></div>
<div class="zoom" style="display:flex;justify-content:center">${heroPhone}</div></div></div></section>
<section class="sec"><div class="wrap">${head('One app, everyone on the project', 'Your team, contractors and clients. One place.', 'Each person sees their own chats and work, with permissions set by you.', 'center')}
<div class="tiles t3 ag-tiles ap-tiles" data-tilt>
<div class="tile dk rv"><span class="chip"><span class="ico-s">${ic('users', 14, '#fff', 2)}</span>Your site team</span><h3>Report by talking.</h3><p class="muted">Engineers share progress by voice, photo or text. Brik turns it into records.</p><div class="vis">${fxBox('Site Group · <b>Tower B</b>', `${fxU('Ramesh K · Site engineer', 'L5 shuttering done. 18 masons today.')}${fxB('DPR updated and DLR drafted for your review.')}`, 92)}</div></div>
<div class="tile rv"><span class="chip"><span class="ico-s">${ic('layers', 14, '#fff', 2)}</span>Your contractors</span><h3>Every contractor, followed up.</h3><p class="muted">Each contractor gets their own chat and login, and Brik chases what is due.</p><div class="vis">${fxBox('Velan Electricals', `${fxB('Today’s DLR is missing. Please share by 6 pm.')}${fxU('Velan S · Contractor', 'Sent. 12 electricians on L7.')}`, 92)}</div></div>
<div class="tile dk rv"><span class="chip"><span class="ico-s">${ic('eye', 14, '#fff', 2)}</span>Your clients</span><h3>Clients kept in the loop.</h3><p class="muted">Clients get updates and answers through their own portal, approved by you.</p><div class="vis">${fxBox('Client · <b>Mr. Rao</b>', `${fxU('Mr. Rao · Client', 'When will floor 7 be ready?')}${fxB('Slab finishes this week. Handover on track for March.')}`, 92)}</div></div>
</div></div></section>
<section class="sec alt"><div class="wrap">${head('Where the site works', 'Everything the site team needs, on their phone.', '', 'center')}
${aboxes([['agent', 'Talk to your Brik', 'Ask a question, describe site progress, request a record or get help with your responsibilities.'], ['chat', 'Communicate as a team', 'Use project group chats and direct conversations to share updates, instructions and evidence.'], ['doc', 'Paperwork made easier', 'Prepare supported forms and reports from natural conversations, photos and voice where available.'], ['clock', 'Stay on top of work', 'Receive relevant reminders, follow-ups, pending actions and project updates on your phone.'], ['check', 'Review and respond', 'Open cards, review drafts and perform permitted actions without navigating complex desktop workflows.'], ['users', 'Connect external parties', 'Contractors and clients can communicate through invited access, with distinct permissions and entitlements.']])}</div></section>
<section class="sec"><div class="wrap"><div class="split">
<div><p class="eyebrow rv">App and Console</p><h2 class="d2 rv">Two platforms. One connected intelligence.</h2><p class="lead rv">The Brikito App is for conversations, coordination and execution. The Brikito Console is for project control. Both share the same projects, people and records.</p><div class="btns rv">${go('console', 'See the Console', 'btn btn-s')}</div></div>
<div class="zoom">${laptop('console-home', 'Brikito Console home on a laptop, connected to the Brikito App')}</div></div></div></section>
<section class="sec alt"><div class="wrap narrow">${head('', 'Brikito App, answered.', '')}${faq([['Who is the Brikito App for?', 'The people who make construction happen, from site engineers to managers. Contractors and clients can join through invited access.'], ['Do I need to fill in forms?', 'Less often. Describe what happened in a conversation, with photos or voice where available, and Brik prepares supported forms and reports for review.'], ['What can contractors and clients see?', 'They communicate through invited access, with distinct permissions and entitlements set by your organisation.'], ['How is it different from the Console?', 'The App is a compact mobile workspace for day-to-day work. The Console is the central workspace for project control. <a class="link" href="/console">About the Console</a>']])}</div></section>
${explore('brikito-app')}${cta('Construction management. As simple as a conversation.', 'See the Brikito App working with your team on one live project.', ['book-a-demo', 'Request a demo'], ['console', 'Brikito Console'])}`;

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
${pfs([['Site updates are scattered across WhatsApp.', 'Decisions, voice notes and drawings get lost in group chats.', 'The <a class="link" href="/brikito-app">Brikito App</a> puts the project chat in one place, and every message becomes a record.'], ['Reports eat the evening.', 'Engineers build the DPR in Excel after work.', '<a class="link" href="/brik-agents">Brik Agents</a> draft the daily report from what the site already posted.'], ['Materials run out without warning.', 'Cement finishes on a Friday evening and the pour stops.', 'Your personal Brik tracks requirements, prepares records for review and follows up until they are resolved.'], ['Nobody has eyes on every site.', 'Managers drive across the city to check crews and progress.', '<a class="link" href="/brikvision">Brik Vision</a>, in development, is designed to monitor your site around the clock and report what matters.']])}</div></section>
<section class="sec alt"><div class="wrap">${head('By project', 'Live on residential, metro and logistics projects.', 'Our pilots run on three kinds of projects today.', 'center')}
${boxes([['layers', 'Residential', 'Towers and housing: many trades, many floors, tight material planning.'], ['truck', 'Metro & infrastructure', 'Long linear sites, many contractors and strict reporting to the client.'], ['box', 'Logistics & industrial', 'Large sheds and yards with fast schedules and heavy deliveries.']])}
<div class="rv" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:36px">${['India', 'UAE', 'Singapore', 'Sri Lanka', 'In your own native language'].map(x => `<span class="chip">${x}</span>`).join('')}</div></div></section>
${explore('')}${cta('See Brikito set up for your role.', 'A 45-minute demo on one live project, set up the way your company works.')}`;

// ---------------- shell ----------------
P.notfound = () => `
<section class="hero" style="padding-bottom:40px"><div class="wrap"><div class="copy"><p class="eyebrow rv">Error 404</p><h1 class="d1 rv dl1">This page has moved off site.</h1><p class="lead rv dl2">The page you’re looking for doesn’t exist or has a new address. Try one of these instead.</p><div class="btns rv dl3" style="justify-content:center">${go('home', 'Go to the homepage')}${go('book-a-demo', 'Book a demo', 'btn btn-s')}</div></div></div></section>
${explore('')}`;
const ROUTES = ['home', 'console', 'brik-agents', 'brik-robotics', 'brikito-app', 'solutions', 'brikvision', 'how-it-works', 'pricing', 'journal', 'about', 'book-a-demo', 'privacy', 'brik-ai-policy'];
const TITLES = { 'brik-ai-policy': 'Generative AI (Brik AI) · Brikito', home: 'Brikito · Intelligent construction', console: 'Brikito Console · Brikito', 'how-it-works': 'How it works · Brikito', pricing: 'Pricing · Brikito', journal: 'Journal · Brikito', about: 'About · Brikito', 'book-a-demo': 'Book a demo · Brikito', privacy: 'Privacy policy · Brikito', 'brik-agents': 'Brik Agents · Brikito', 'brik-robotics': 'Brik Robotics · Brikito', 'brikito-app': 'Brikito App · Brikito', solutions: 'Solutions · Brikito', brikvision: 'Brik Vision · Brikito' };
const MEGA = [['Products', [['brik-agents', 'Brik Agents', 'Powerful AI agents. Built for construction.', 'agent'], ['brikvision', 'Brik Vision', 'Your site. Always in sight.', 'eye', 'In development'], ['brik-robotics', 'Brik Robotics', 'Building the future of construction.', 'robot', 'Future roadmap']]], ['Platform', [['console', 'Brikito Console', 'Your construction. In command.', 'monitor'], ['brikito-app', 'Brikito App', 'As simple as a conversation.', 'mobile']]]];
const nav = () => `<header class="nav"><div class="wrap in">
<a class="logo breathe" href="/" aria-label="Brikito home">${logo(28, 'black')}</a>
<nav class="links" aria-label="Main"><button type="button" data-mega="all" aria-expanded="false">Products <span aria-hidden="true" style="font-size:10px">▾</span></button><a href="/solutions">Solutions</a><a href="/pricing">Pricing</a><a href="/blog">Journal</a><a href="/about">Company</a></nav>
<div class="right"><a class="signin" href="/notify">Sign in</a><a class="btn btn-p btn-sm" href="/book-a-demo">Book a demo</a><button class="burger" type="button" aria-label="Menu" data-burger><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00081A" stroke-width="1.8" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg></button></div></div>
<div class="mega" data-megapanel><div class="wrap"><div class="mega-grid">${MEGA.map(g => `<div class="mega-col" data-g="${g[0].toLowerCase()}"><p class="mega-h">${g[0]}</p>${g[1].map(x => `<a class="mega-it" href="${U(x[0])}"><span class="ico">${ic(x[3], 20)}</span><span class="mega-t"><b>${x[1]}${x[4] ? ` <em class="mega-tag">${x[4]}</em>` : ''}</b><span>${x[2]}</span></span></a>`).join('')}</div>`).join('')}</div></div></div></header>${window.__BUILD_ROUTE__ === 'book-a-demo' ? '' : `<div class="ann" role="region" aria-label="Launch offer"><script>try{if(localStorage.getItem("brikAnn1"))document.currentScript.parentNode.hidden=true}catch(e){}</script><div class="ann-in"><img class="ann-av" src="/img/brik-head-v2.webp" alt="" width="26" height="26"><p><b>Launch offer:</b> <span class="ann-long">the first 10 teams to book a demo get a 14-day free trial of Brikito.</span><span class="ann-short">first 10 teams get a 14-day free trial.</span> <a href="/book-a-demo?offer=14-day-trial">Claim your spot <span aria-hidden="true">→</span></a></p><button class="ann-x" type="button" aria-label="Dismiss offer banner" onclick="this.closest('.ann').hidden=true;try{localStorage.setItem('brikAnn1','1')}catch(e){}">✕</button></div></div>`}
<div class="sheet" data-sheet>${MEGA.map(g => `<p class="sheet-h">${g[0]}</p>${g[1].map(x => `<a href="${U(x[0])}">${x[1]}${x[4] ? ` <em class="sheet-tag">${x[4]}</em>` : ''}</a>`).join('')}`).join('')}<p class="sheet-h">Company</p><a href="/solutions">Solutions</a><a href="/pricing">Pricing</a><a href="/about">About us</a><a href="/blog">Journal</a><div class="sheet-cta"><a class="btn btn-p" href="/book-a-demo">Book a demo</a><a class="btn btn-s" href="/notify">Sign in</a></div></div>`;
const footer = () => `<footer><div class="wrap"><div class="ft-top"><div class="ft-brand"><a class="ft-logo" href="/" aria-label="Brikito home"><svg width="34" height="34" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="lgft" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1154BA"></stop><stop offset=".5" stop-color="#1154BA"></stop><stop offset="1" stop-color="#4F86D9"></stop></linearGradient></defs><path d="M25 0L37.24 0A91.35 91.35 0 0 1 100 25L100 75L75 75L75 25L25 25Z M75 100L62.76 100A91.35 91.35 0 0 1 0 75L0 25L25 25L25 75L75 75Z" fill="url(#lgft)"></path></svg><span>Brikito</span></a><p class="ft-tag">Intelligence Behind Every Structure. The world’s simplest construction management software: site chat, daily reports, materials and approvals in one app.</p><div class="ft-cta"><a class="ft-btn" href="/book-a-demo">Book a demo <span aria-hidden="true">→</span></a><a class="ft-btn2" href="mailto:hey@brikito.com"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="17" height="17"><rect x="2" y="4" width="20" height="16" rx="3"></rect><path d="m22 7-10 6L2 7"></path></svg>hey@brikito.com</a></div><div class="ft-soc"><a href="https://www.youtube.com/@Brikitoai" target="_blank" rel="noopener" aria-label="Brikito on YouTube"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg></a><a href="https://www.instagram.com/brikitoai/" target="_blank" rel="noopener" aria-label="Brikito on Instagram"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z"></path><path d="M17.5 6.5h.01"></path></svg></a><a href="https://www.linkedin.com/company/brikito" target="_blank" rel="noopener" aria-label="Brikito on LinkedIn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg></a><a href="https://www.facebook.com/brikitoai" target="_blank" rel="noopener" aria-label="Brikito on Facebook"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a></div></div><div class="cols"><div><h5>Products</h5><a href="/brik-agents">Brik Agents</a><a href="/brikvision">Brik Vision</a><a href="/brik-studio">Brik Studio</a><a href="/brik-robotics">Brik Bots</a></div><div><h5>Platform</h5><a href="/console">Brikito OS</a><a href="/brikito-app">Brikito App</a><a href="/pricing">Pricing</a></div><div><h5>Free tools</h5><a href="/delay-cost-calculator">Delay cost calculator</a><a href="/free-tools#dpr-kit">DPR template</a><a href="/free-tools#material-tracker">Material &amp; BOQ tracker</a><a href="/cement-steel-calculator">Cement &amp; steel calculator</a><a href="/free-tools">All free tools</a></div><div><h5>Company</h5><a href="/about">About us</a><a href="/solutions">Solutions</a><a href="/how-it-works">How it works</a><a href="/blog">Journal</a></div><div><h5>Get started</h5><a href="/book-a-demo">Talk to our team</a><a href="/book-a-demo?offer=14-day-trial">14-day free trial</a></div></div></div><div class="ft-trust"><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>Data hosted in India</span><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><circle cx="12" cy="12" r="10"></circle><path d="m8 12 3 3 5-6"></path></svg>Nothing sent without your approval</span><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"></path></svg>Works in your own native language</span><span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>Serving India, UAE, Singapore and Sri Lanka</span></div><div class="bottom"><span>© 2026 Brikito. All rights reserved.</span><span class="ft-legal"><a href="/privacy">Privacy policy</a><a href="/brik-ai-policy">Generative AI (Brik AI)</a></span></div></div></footer>`;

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
        push('Today’s site report is ready', 'Brik · sent to the office at 6:00 PM', true);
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
    if (ab) ab.addEventListener('click', () => { const l = document.querySelector('.bc-launch'); if (l) l.click(); else location.href = '/brik-agents'; });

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
      ['AI that manages', 'your construction.'],
      ['Powerful AI agents.', 'Built for construction.'],
      ['Less paperwork. Less chasing.', 'More building.'],
      ['Construction management.', 'As simple as a conversation.'],
      ['Your construction.', 'In command.'],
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
  // homepage agents switcher: tap an agent, or let it cycle
  root.querySelectorAll('[data-om]').forEach(om => {
    const tabs = [...om.querySelectorAll('[data-om-t]')], panes = [...om.querySelectorAll('[data-om-p]')];
    let cur = 0, timer = null, vis = false;
    const show = k => { cur = k; tabs.forEach((t, j) => { t.classList.toggle('on', j === k); t.setAttribute('aria-selected', j === k); }); panes.forEach((p, j) => p.classList.toggle('on', j === k)); };
    const loop = () => { clearInterval(timer); timer = setInterval(() => { if (vis) show((cur + 1) % tabs.length); }, 6000); };
    tabs.forEach((t, j) => t.addEventListener('click', () => { show(j); loop(); }));
    new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; }), { threshold: .3 }).observe(om); loop();
  });
  root.querySelectorAll('[data-agents]').forEach(w => {
    const tabs = [...w.querySelectorAll('[data-ag]')], phs = [...w.querySelectorAll('[data-agp]')];
    let cur = 0, timer = null, auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const play = ph => { clearTimeout(ph._t); const items = [...ph.querySelectorAll('[data-t]')], typ = ph.querySelector('.ap-typing'), chat = ph.querySelector('.ap-chat'); items.forEach(e => e.classList.remove('shown')); typ.classList.remove('shown'); let k = 0; const step = () => { if (k >= items.length) return; const e = items[k]; if (e.hasAttribute('data-brik') && !typ.classList.contains('shown')) { chat.insertBefore(typ, e); typ.classList.add('shown'); ph._t = setTimeout(step, 1100); return; } typ.classList.remove('shown'); e.classList.add('shown'); k++; ph._t = setTimeout(step, e.classList.contains('me') ? 700 : 1000); }; ph._t = setTimeout(step, 250); };
    const show = i => { cur = i; play(phs[i]); tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); }); phs.forEach((p, k) => { p.classList.toggle('on', k === i); p.toggleAttribute('aria-hidden', k !== i); }); if (auto) { clearTimeout(timer); timer = setTimeout(() => show((cur + 1) % tabs.length), 6000); } };
    w.addEventListener('ag-stop', () => { auto = false; clearTimeout(timer); });
    tabs.forEach((t, i) => t.addEventListener('click', () => { auto = false; w.classList.add('manual'); clearTimeout(timer); show(i); const st = w.querySelector('.agstage').getBoundingClientRect(); if (innerWidth <= 980 && (st.top < 0 || st.bottom > innerHeight)) scrollTo({ top: st.top + scrollY - 70, behavior: 'smooth' }); }));
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && auto && !timer) show(cur); }), { threshold: .3 }).observe(w);
  });
  root.querySelectorAll('.ap .ap-chips').forEach(c => { c.removeAttribute('data-t'); c.classList.add('ap-sugg'); const ph = c.closest('.scr'); ph.insertBefore(c, ph.querySelector('.ap-comp')); });
  root.querySelectorAll('[data-fw]').forEach(fw => new IntersectionObserver(es => es.forEach(e => fw.classList.toggle('lit', e.isIntersecting)), { threshold: .2 }).observe(fw));
  // brand moment: Brik follows the cursor a little, and drifts on scroll
  root.querySelectorAll('[data-brand]').forEach(sec => {
    const art = sec.querySelector('.bm-art'); if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, mx = 0, my = 0;
    const upd = () => { raf = 0; const r = sec.getBoundingClientRect(); const p = (innerHeight - r.top) / (innerHeight + r.height); art.style.setProperty('--sy', ((p - .5) * -60).toFixed(1) + 'px'); art.style.setProperty('--rx', my.toFixed(2) + 'deg'); art.style.setProperty('--ry', mx.toFixed(2) + 'deg'); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    sec.addEventListener('pointermove', e => { const r = sec.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width - .5) * 14; my = ((e.clientY - r.top) / r.height - .5) * -10; if (!raf) raf = requestAnimationFrame(upd); });
    sec.addEventListener('pointerleave', () => { mx = my = 0; if (!raf) raf = requestAnimationFrame(upd); }); upd();
  });
  // Brik Agents hero: one simple example at a time
  root.querySelectorAll('[data-bh]').forEach(st => {
    const wait = t => new Promise(r => setTimeout(r, t));
    const all = i => st.querySelectorAll(`[data-row="${i}"]`);
    let gen = 0, idx = 0;
    const stillMode = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const play = async i => { const g = ++gen; idx = i;
      st.querySelectorAll('[data-row]').forEach(e => e.classList.remove('cur', 'on', 'fly')); st.classList.remove('busy');
      st.querySelectorAll('[data-go]').forEach((d, k) => d.classList.toggle('on', k === i));
      all(i).forEach(e => e.classList.add('cur'));
      const step = async (sel, c, t) => { if (g !== gen) throw 0; st.querySelectorAll(`${sel}[data-row="${i}"]`).forEach(e => e.classList.add(c)); await wait(t); };
      try {
        if (stillMode) { await step('.bh-in', 'on', 0); await step('.bh-out', 'on', 0); return; }
        await wait(300); await step('.bh-cap span', 'on', 500); await step('.bh-in', 'on', 900);
        await step('.bh-line.in', 'fly', 900); st.classList.add('busy'); await wait(1200); st.classList.remove('busy');
        await step('.bh-line.out', 'fly', 850); await step('.bh-out', 'on', 3600);
        if (g === gen) play((i + 1) % 3);
      } catch (e) {}
    };
    st.querySelectorAll('[data-go]').forEach(d => d.addEventListener('click', () => play(+d.dataset.go)));
    let started = false;
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !started) { started = true; play(0); } }), { threshold: .3 }).observe(st);
  });
  // pricing: monthly/annual toggle and local currency
  root.querySelectorAll('[data-pricing-ctl]').forEach(ctl => {
    const sel = ctl.querySelector('[data-cur]'), wrap = root.querySelector('[data-pricing]')?.closest('.wrap'), pg = root;
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');
    const byTz = [[/^Asia\/(Kolkata|Calcutta)$/, 'INR'], [/^Asia\/Dubai$/, 'AED'], [/^Asia\/Singapore$/, 'SGD'], [/^Asia\/Colombo$/, 'LKR'], [/^Asia\/Riyadh$/, 'SAR'], [/^Asia\/Qatar$/, 'QAR'], [/^Asia\/Muscat$/, 'OMR'], [/^Asia\/Kuwait$/, 'KWD'], [/^Asia\/Bahrain$/, 'BHD'], [/^Asia\/(Kuala_Lumpur|Kuching)$/, 'MYR'], [/^Europe\/(London|Belfast)$/, 'GBP'], [/^Europe\//, 'EUR'], [/^Australia\//, 'AUD'], [/^Pacific\/Auckland$/, 'NZD'], [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns)$/, 'CAD'], [/^America\//, 'USD']];
    let code = 'USD'; for (const [re, c] of byTz) if (re.test(tz)) { code = c; break; }
    try { const saved = localStorage.getItem('brikito-cur'); if (saved && CURS.some(c => c[0] === saved)) code = saved; } catch (e) {}
    const nice = (v, c) => { if (c === 'INR') return Math.round(v); if (v >= 10000) return Math.round(v / 100) * 100; if (v >= 1000) return Math.round(v / 10) * 10; if (v >= 100) return Math.round(v); return Math.round(v * 10) / 10; };
    const fmt = (inr, c) => { const cur = CURS.find(x => x[0] === c); const v = nice(inr * cur[2], c); return cur[3] + v.toLocaleString(c === 'INR' ? 'en-IN' : 'en-US', { maximumFractionDigits: v < 100 ? 1 : 0 }); };
    const apply = c => { sel.value = c; const cur = CURS.find(x => x[0] === c);
      pg.querySelectorAll('[data-inr]').forEach(e => { e.textContent = fmt(+e.dataset.inr, c); });
      pg.querySelectorAll('[data-tax]').forEach(e => { e.textContent = cur[4]; });
      const n = pg.querySelector('[data-fxnote]'); if (n) { n.hidden = c === 'INR'; n.querySelector('[data-curname]').textContent = cur[1] + 's'; } };
    sel.addEventListener('change', () => { apply(sel.value); try { localStorage.setItem('brikito-cur', sel.value); } catch (e) {} });
    ctl.querySelectorAll('[data-bill]').forEach(b => b.addEventListener('click', () => { ctl.querySelectorAll('[data-bill]').forEach(x => x.classList.toggle('on', x === b)); pg.querySelector('[data-pricing]').classList.toggle('yearly', b.dataset.bill === 'y'); }));
    apply(code);
  });
  // tangled tools -> one Brikito, driven by scroll
  root.querySelectorAll('[data-tangle]').forEach(sec => {
    const rope = sec.querySelector('.tg-rope'), line = sec.querySelector('.tg-line');
    const L = rope.getTotalLength ? rope.getTotalLength() : 3000; line.setAttribute("d",rope.getAttribute("d"));line.style.strokeDasharray=L;
    const tip=document.createElementNS("http://www.w3.org/2000/svg","circle");
    tip.setAttribute("r",10);tip.setAttribute("fill","#173bb6");line.after(tip);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const upd = () => { raf = 0; const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
      let p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1; if (still) p = 1;
      const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const draw = Math.min(1, Math.max(0, p / .81)), merge = ease(Math.min(1, Math.max(0, (p - .73) / .22)));
      sec.style.setProperty('--draw', draw); sec.style.setProperty('--m', merge);
      line.style.strokeDashoffset=L*(1-draw);
      const pos=rope.getPointAtLength(L*draw);tip.setAttribute("cx",pos.x);tip.setAttribute("cy",pos.y);tip.style.opacity=draw>0&&draw<1?1:0;
      sec.classList.toggle('solved', merge > .55);
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); addEventListener('resize', upd); upd();
  });
  // live Console demo: chat request -> Brik cursor -> new indent row
  root.querySelectorAll('[data-livedemo]').forEach(ld => {
    const msgs = ld.querySelector('[data-msgs]'), inp = ld.querySelector('[data-in]'), cur = ld.querySelector('[data-cursor]'), ghost = ld.querySelector('[data-ghost]'), cnt = ld.querySelector('[data-cnt]');
    const face = '<img src="/img/brik-head-v2.webp" alt="">';
    const m = (who, av, col, t, time) => `<div class="ld-m"><span class="ld-av" style="background:${col}">${av}</span><div><small><b>${who}</b> ${time}</small><p>${t}</p></div></div>`;
    const bm = (t, time) => `<div class="ld-m brik"><span class="ld-av face">${face}</span><div><small><b>Brik AI</b> ${time}</small><p>${t}</p></div></div>`;
    const wait = t => new Promise(r => setTimeout(r, t));
    const add = h => { const d = document.createElement('div'); d.innerHTML = h; const e = d.firstElementChild; msgs.appendChild(e); requestAnimationFrame(() => e.classList.add('in')); while (msgs.children.length > 6) msgs.removeChild(msgs.firstElementChild); return e; };
    const typeIn = async t => { inp.classList.add('typing'); inp.textContent = ''; for (let k = 1; k <= t.length; k++) { inp.innerHTML = t.slice(0, k).replace(/^@BrikAI|^@Brik\w*/, x => `<b>${x}</b>`); await wait(42); } await wait(350); inp.classList.remove('typing'); inp.textContent = 'Message Site Group · tag @BrikAI'; };
    const pos = (el, dx = 0, dy = 0) => { const a = ld.getBoundingClientRect(), b = el.getBoundingClientRect(); return [b.left - a.left + dx, b.top - a.top + dy]; };
    const moveTo = async ([x, y], ms = 900) => { cur.style.transition = `transform ${ms}ms cubic-bezier(.65,0,.35,1)`; cur.style.transform = `translate(${x}px,${y}px)`; await wait(ms); };
    const fill = async (el, t, d = 35) => { el.textContent = ''; for (let k = 1; k <= t.length; k++) { el.textContent = t.slice(0, k); await wait(d); } };
    let running = false;
    const run = async () => {
      if (running) return; running = true;
      while (true) {
        msgs.innerHTML = ''; ghost.classList.remove('show', 'done'); ['gname', 'gqty', 'gdate'].forEach(k => ghost.querySelector(`[data-${k}]`).textContent = ''); cur.classList.remove('on');
        await wait(500);
        add('<div class="ra-ev"><i></i><b>Arun Kumar</b> created a DPR <a>View</a></div>'); await wait(700);
        add(m('Ramesh K', 'RK', '#1154BA', 'L8 slab pour is tomorrow 7:30 am. Cement stock is low.', '9:02 am')); await wait(1300);
        add(bm('40 bags left. At 18 bags a day, it runs out Tuesday.', '9:02 am')); await wait(1500);
        await typeIn('@BrikAI raise an indent for 50 bags OPC53');
        add(m('Priya S', 'PS', '#0F766E', '<b class="men">@BrikAI</b> raise an indent for 50 bags OPC53', '9:04 am')); await wait(700);
        const tm = add(bm('<span class="ld-think">Creating an indent<i></i><i></i><i></i></span>', '9:04 am')); await wait(900);
        const [sx, sy] = pos(tm, 30, 30); cur.style.transition = 'none'; cur.style.transform = `translate(${sx}px,${sy}px)`; cur.classList.add('on'); await wait(300);
        ghost.classList.add('show'); await wait(250);
        await moveTo(pos(ghost, 70, 12), 1100);
        await fill(ghost.querySelector('[data-gname]'), 'OPC53 cement, 50 bags');
        await moveTo(pos(ghost, 70, 30), 300); await fill(ghost.querySelector('[data-gqty]'), 'Material · Created by Brik', 22);
        await moveTo(pos(ghost.children[1], 8, 12), 350); await fill(ghost.querySelector('[data-gdate]'), 'IND-2248', 45);
        ghost.classList.add('done'); await wait(400);
        await moveTo(pos(tm, 30, 30), 900); cur.classList.remove('on');
        tm.querySelector('p').innerHTML = 'Raised <span class="ld-ref">IND-2248</span> for 50 bags OPC53, needed by Dec 18. Waiting for your approval.'; await wait(500); add('<div class="ra-card"><i>' + '⬚' + '</i><b>IND-2248</b> OPC53 cement <span>1 item · Brik</span><em><i></i>Pending approval</em><small>9:04 am ›</small></div>');
        await wait(5200);
      }
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { add(m('Priya S', 'PS', '#0F766E', '<b class="men">@Brik</b>, raise an indent for 50 bags OPC53', '9:04 am')); add(bm('Raised <span class="ld-ref">IND-2248</span> for 50 bags OPC53.', '9:04 am')); ghost.classList.add('show', 'done'); ghost.querySelector('[data-gname]').textContent = 'OPC53 cement, 50 bags'; ghost.querySelector('[data-gqty]').textContent = 'Material · Created by Brik'; ghost.querySelector('[data-gdate]').textContent = 'IND-2248'; return; }
    new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) run(); }), { threshold: .35 }).observe(ld);
  });
  // try Brik: tap a suggestion, it types into the bar, sends, and Brik answers
  const TRY = {
    'What needs me?': () => `<b>3 items need you today.</b> Indent IND-2247 for approval, a DLR from Velan Electricals and a client question on Floor 7.`,
    'Who is short today?': () => `Masonry on L5 is short by 4. Velan’s gang planned 22 and 18 are on site. Shall I follow up with them?${apTable('Labour today', 'Live', ['Team', 'Plan', 'Actual'], [['Masonry · L5', '22', '18'], ['Shuttering', '6', '6']], [], ['Follow up', 'Later'])}`,
    'Raise an indent': () => `Sure. What do you need, how much, and by when? For example: “40 bags OPC53 for Tower B by Friday”.`,
    'Show site photos': () => `Here are today’s approved photos from Floor 7.${apTable('Site photos · Floor 7', '3 approved', null, [], [['Slab reinforcement', '10:42 am'], ['Shuttering, grid C', '11:20 am'], ['Cover blocks check', '2:30 pm']], ['Open photos'])}`,
    'When is the pour?': () => `The Floor 7 slab pour is planned for Thursday, 7:30 am, subject to the cover check. I’ll update you once it’s confirmed.`,
  };
  root.querySelectorAll('[data-agents]').forEach(w => w.addEventListener('click', e => {
    const b = e.target.closest('[data-try]'); if (!b) return;
    const ph = b.closest('.agph'), chat = ph.querySelector('.ap-chat'), inp = ph.querySelector('.ap-in'), typ = ph.querySelector('.ap-typing'), q = b.dataset.try;
    if (ph._busy) return; ph._busy = true; clearTimeout(ph._t);
    w.classList.add('manual'); w.dispatchEvent(new CustomEvent('ag-stop'));
    const hint = inp.textContent; inp.classList.add('typing'); inp.textContent = ''; let k = 0;
    const add = html => { const d = document.createElement('div'); d.innerHTML = html; const el = d.firstElementChild; el.classList.add('shown'); chat.insertBefore(el, typ); while (chat.children.length > 9) chat.removeChild(chat.firstElementChild); return el; };
    const typeIt = () => { if (k < q.length) { inp.textContent = q.slice(0, ++k); return setTimeout(typeIt, 38); }
      setTimeout(() => { inp.textContent = hint; inp.classList.remove('typing'); add(apMe(q, 'now'));
        chat.appendChild(typ); typ.classList.add('shown');
        setTimeout(() => { typ.classList.remove('shown'); add(apBrik(TRY[q](), 'now')); ph._busy = false; }, 1300); }, 250); };
    typeIt();
  }));
  // buttons lean gently toward the cursor
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) root.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
  // reading progress bar
  if (root.querySelector('[data-agents]') && !document.querySelector('.readbar')) { const bar = document.createElement('div'); bar.className = 'readbar'; document.body.appendChild(bar); const u = () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; }; addEventListener('scroll', u, { passive: true }); u(); }
  // product tiles: soft spotlight and tilt that follow the cursor
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) root.querySelectorAll('[data-tilt] .tile').forEach(t => {
    t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; t.style.setProperty('--mx', x * 100 + '%'); t.style.setProperty('--my', y * 100 + '%'); t.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 3}deg) translateY(-4px)`; });
    t.addEventListener('pointerleave', () => { t.style.transform = ''; });
  });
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
  // form: the live demo-request form, saved by api.brikito.com
  const form = root.querySelector('#demoRequestForm');
  if (form) {
    const $ = id => form.querySelector('#' + id), msg = $('formMessage');
    const sync = (sel, field, input) => () => { const o = $(sel).value === 'Other'; $(field).hidden = !o; $(input).required = o; if (!o) $(input).value = ''; };
    const syncRole = sync('role', 'otherRoleField', 'otherRole'), syncRegion = sync('region', 'otherRegionField', 'otherRegion');
    $('role').addEventListener('change', syncRole); $('region').addEventListener('change', syncRegion); syncRole(); syncRegion();
    // Proxied to https://api.brikito.com/book-a-demo by the rewrite in vercel.json.
    const ENDPOINT = '/demo-request';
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
      const val = k => (data.get(k) || '').trim();
      const other = (k, o) => val(k) === 'Other' ? val(o) : val(k);
      const body = { name: val('firstName'), email: val('workEmail'), whatsapp: val('whatsapp'), company: val('company'),
        role: other('role', 'otherRole'), team_size: val('teamSize').replace('–', '-'), region: other('region', 'otherRegion'),
        challenge: val('challenge'), page: location.href.slice(0, 2000), website: val('website') };
      btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = ''; msg.className = 'full form-msg';
      const sendMail = !!ev && !data.get('website');
      const fail = t => { msg.textContent = t; msg.className = 'full form-msg bad'; };
      const sorry = 'Sorry, something went wrong. Please try again, or email us at marketing@brikito.com.';
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(25000) })
        .then(async r => {
          if (r.status === 429) return fail('Too many requests. Please wait a few minutes and try again, or email us at marketing@brikito.com.');
          if (r.status === 422) {
            const er = await r.json().catch(() => null), f = er && er.error && er.error.details && er.error.details.fields;
            return fail(f ? [...new Set(Object.values(f))].join(' ') : 'Please check your details and try again.');
          }
          if (!r.ok) return fail(sorry);
          // only after the request is saved, so a failed try never emails the lead
          if (sendMail) fetch(EMAIL_HOOK, { method: 'POST', mode: 'no-cors', keepalive: true, body: data }).catch(() => {});
          form.reset(); syncRole(); syncRegion(); started = false;
          msg.textContent = sendMail ? 'Thanks! Check your inbox: we have emailed you a link to book a demo slot with our founder.' : 'Thanks! Your demo request has been received. Our team will contact you within one working day.'; msg.className = 'full form-msg ok';
          if (window.gtag) gtag('event', 'generate_lead', { form: 'book_a_demo' });
          if (window.fbq) fbq('track', 'Lead');
        })
        .catch(() => fail(sorry))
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


// ---------------- scroll motion (Orbix-style feel) ----------------
(function motion() {
  if (window.__BUILD_ROUTE__ || !window.requestAnimationFrame) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.getElementById('app') || document.body;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  // A. headings colour in word by word
  const words = [];
  root.querySelectorAll('h2.d2, .sec .head h2').forEach(h => {
    if (h.dataset.mw) return; h.dataset.mw = 1;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3 && c.textContent.trim()) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.appendChild(document.createTextNode(w)); else { const s = document.createElement('span'); s.className = 'mw'; s.textContent = w; f.appendChild(s); } });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
    });
    walk(h); words.push([h, [...h.querySelectorAll('.mw')]]);
  });
  // B. hero fades back as you leave it
  const hero = root.querySelector('section.hero .copy') || root.querySelector('section.hero .wrap');
  // C. cards rise and straighten as they enter
  const cards = [...root.querySelectorAll('.fx, .tiles .tile, .g3 > .box, .g4 > .box, .vals > .val')];
  cards.forEach((c, i) => { c.dataset.mi = i % 3; });
  // D. images come into focus
  const imgs = [...root.querySelectorAll('.shot img, .laptop .lscr img, .cs-shot, .vg-cam, .zoom .win')];
  // E. scroll progress pill
  const pct = null;
  let ticking = false;
  const frame = () => {
    ticking = false;
    const vh = innerHeight, sy = scrollY;
    words.forEach(([h, ws]) => {
      const r = h.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      const p = clamp((vh * 0.92 - r.top) / (vh * 0.5));
      const n = ws.length; ws.forEach((w, k) => { const t = clamp(p * (n + 2) - k); w.style.opacity = (0.16 + 0.84 * t).toFixed(3); });
    });
    cards.forEach(c => {
      const r = c.getBoundingClientRect(); if (r.top > vh + 100 || r.bottom < -100) return;
      const t = ease(clamp((vh - r.top) / (vh * 0.45))); const side = [-1, 0, 1][+c.dataset.mi];
      c.style.translate = `${((1 - t) * side * 40).toFixed(1)}px ${((1 - t) * 90).toFixed(1)}px`;
      c.style.rotate = `${((1 - t) * side * 5).toFixed(2)}deg`;
      c.style.scale = (0.92 + 0.08 * t).toFixed(4);
    });
    if (pct) { const max = document.documentElement.scrollHeight - vh; const v = max > 0 ? Math.round(clamp(sy / max) * 100) : 0; pct.querySelector('.mp-pc').textContent = v + '%'; pct.querySelector('.mp-bar u').style.width = v + '%'; pct.classList.toggle('on', sy > vh * 0.3); }
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();
})();
})();
