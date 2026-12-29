// The page on your phone (server/remote.mjs): who needs you, the whole question, and your answer. It asks every 3 seconds while it shows.
import { request } from './js/control.js';
const $ = (i) => document.getElementById(i),
  KEY = 'agent-office.phone';
const el = (t, c, ...x) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  e.append(...x.filter((y) => y || y === 0));
  return e;
};
const button = (text, fn, main) => {
  const b = el('button', main ? 'main' : '', text);
  b.type = 'button';
  b.onclick = fn;
  return b;
};
let key = sessionStorage.getItem(KEY) || '',
  rows = new Map(),
  shown = new Map(),
  over = false;
const STATE = { need: 'Needs you', work: 'Working', think: 'Thinking', idle: 'Finished, waiting for you', failed: 'Stopped by an error', quiet: 'Quiet' };
async function ask(what, body) {
  try {
    const r = await fetch(`api/${what}`, { method: body ? 'POST' : 'GET', headers: { 'x-office-key': key, ...(body ? { 'content-type': 'application/json' } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}), cache: 'no-store' }),
      j = await r.json();
    if (r.status === 401 || r.status === 410) over = true;
    return r.ok ? j : { error: j.error || 'That didn’t work.' };
  } catch {
    return { error: 'Your computer can’t be reached. Is it on, in the same network, and is the phone page still switched on?', away: true };
  }
}
function question(a) {
  const box = el('section', 'card need', el('b', '', `${a.name} needs you`)),
    row = el('div', 'row'),
    note = el('small'),
    go = (body) => async () => {
      for (const b of row.children) b.disabled = true;
      const r = await ask('answer', { id: a.id, ...body() });
      if (!r.error) return look();
      note.textContent = r.error;
      for (const b of row.children) b.disabled = false;
    };
  let yes;
  if (a.tool === 'AskUserQuestion') {
    const get = (a.input.questions || []).map((q, n) => {
      const f = el('fieldset', '', el('legend', '', q.question)),
        all = (q.options || []).map((o) => {
          const i = el('input');
          i.type = q.multiSelect ? 'checkbox' : 'radio';
          i.name = `${a.id}${n}`;
          i.value = o.label;
          f.append(el('label', '', i, el('span', '', o.label, o.description && el('small', '', o.description))));
          return i;
        }),
        own = el('input');
      own.type = 'text';
      own.placeholder = 'Something else';
      own.setAttribute('aria-label', `Something else: ${q.question}`);
      own.oninput = () => own.value && !q.multiSelect && all.forEach((x) => (x.checked = false));
      if (!q.multiSelect) all.forEach((x) => (x.onchange = () => (own.value = '')));
      f.append(own);
      box.append(f);
      return [q.question, () => [...all.filter((x) => x.checked).map((x) => x.value), own.value.trim()].filter(Boolean).join(', ')];
    });
    yes = button('Send answer', go(() => ({ allow: true, answers: Object.fromEntries(get.map(([k, f]) => [k, f()])) })), true);
    row.append(yes, button('Don’t answer', go(() => ({ allow: false, note: 'The user does not want to answer this.' }))));
  } else {
    const { title, parts } = request(a.tool, a.input),
      plan = a.tool === 'ExitPlanMode',
      why = el('input');
    box.append(el('p', '', title));
    for (const [k, v] of parts) {
      if (k) box.append(el('small', '', k));
      const p = el('pre', '', v);
      p.tabIndex = 0;
      p.setAttribute('role', 'region');
      p.setAttribute('aria-label', k || title);
      box.append(p);
    }
    why.type = 'text';
    why.placeholder = plan ? 'What should change?' : 'Why not, or what to do instead';
    why.setAttribute('aria-label', why.placeholder);
    yes = button(plan ? 'Go ahead' : 'Allow once', go(() => ({ allow: true })), true);
    row.append(yes, button(plan ? 'Keep planning' : 'Don’t allow', go(() => ({ allow: false, note: why.value }))));
    box.append(why);
  }
  box.append(row, note);
  yes.disabled = true; // not by a tap that was meant for something else
  setTimeout(() => (yes.disabled = false), 900);
  return box;
}
function session(a) {
  const text = el('small'),
    t = el('textarea'),
    said = el('small'),
    send = button('Send', async () => {
      if (!t.value.trim()) return;
      send.disabled = true;
      const r = await ask('say', { session: a.id, text: t.value });
      said.textContent = r.error || 'Sent.';
      if (!r.error) t.value = '';
      look();
    }, true),
    more = el('details', '', el('summary', '', 'Write to it'), t, send, said),
    box = el('section', 'card', el('b', '', a.name), text, more);
  t.rows = 3;
  t.maxLength = 20000;
  t.setAttribute('aria-label', `Write to ${a.name}`);
  return { box, set(x) {
    text.textContent = STATE[x.state] ? `${STATE[x.state]}${['work'].includes(x.state) && x.text ? `: ${x.text}` : ''}` : x.text;
    more.hidden = !x.write && !t.value;
    send.disabled = !x.write;
  } };
}
/** Cards stay as they are while you write in them. Only what is new or gone changes. */
function sync(map, box, list, make) {
  for (const [id, v] of map) if (!list.some((x) => x.id === id)) (v.box || v).remove(), map.delete(id);
  for (const x of list) {
    if (!map.has(x.id)) {
      const v = make(x);
      map.set(x.id, v);
      box.append(v.box || v);
    }
    map.get(x.id).set?.(x);
  }
}
async function look() {
  if (!key || over) return;
  const r = await ask('now');
  if (r.error) {
    $('said').textContent = r.error;
    if (over) {
      sessionStorage.removeItem(KEY);
      $('asks').replaceChildren();
      $('list').replaceChildren();
    }
    return;
  }
  $('said').textContent = r.asks.length ? (r.asks.length === 1 ? 'One question for you.' : `${r.asks.length} questions for you.`) : r.agents.some((a) => a.state === 'need') ? 'One needs you at your computer.' : r.agents.length ? 'Nobody needs you right now.' : 'No session is running.';
  sync(shown, $('asks'), r.asks, question);
  sync(rows, $('list'), r.agents.filter((a) => !r.asks.some((q) => q.session === a.id)), session);
}
const code = location.hash.slice(1);
if (/^[0-9a-f]{48}$/.test(code)) {
  history.replaceState(null, '', location.pathname);
  const r = await ask('open', { code });
  if (r.key) sessionStorage.setItem(KEY, (key = r.key));
  else {
    key = '';
    $('said').textContent = r.error;
  }
} else if (!key) $('said').textContent = 'Scan the code on your computer: Settings, Set up, Answer from my phone.';
addEventListener('hashchange', () => location.reload()); // another code, in the same tab
await look();
setInterval(() => document.hidden || look(), 3000);
document.addEventListener('visibilitychange', () => document.hidden || look());
