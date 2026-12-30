/* Úkoly ze školy bez nové verze: stáhne lessons.js (a seznam nahrávek) z větve main a použije je při příštím spuštění.
   Stažený soubor se nespouští – bere se jen JSON a každý text se zkontroluje. */
(function(){
'use strict';
const BASE = 'https://raw.githubusercontent.com/Ugga83/leontyncina-skola/main/app/src/main/assets/www/';
const KEY = 'mat_remoteLessons', VKEY = 'mat_remoteVoice';
const parse = t => JSON.parse(t.slice(t.indexOf('window.LESSONS =') + 16).trim().replace(/;$/, ''));
// no HTML characters anywhere, known shape only
const safe = v => typeof v === 'string' ? !/[<>"'&`\\]/.test(v) : Array.isArray(v) ? v.every(safe)
  : v && typeof v === 'object' ? Object.entries(v).every(([k,x])=>safe(k) && safe(x)) : ['number','boolean'].includes(typeof v);
const valid = d => !!d && Number.isInteger(d.ver) && safe(d) && d.pics && Array.isArray(d.lessons) && d.lessons.length > 0
  && d.lessons.every(l=>/^\w+$/.test(l.id) && /^\w+$/.test(l.c) && Array.isArray(l.pics) && Array.isArray(l.days)
    && l.days.every(x=>x.title && Array.isArray(x.dates) && Array.isArray(x.cols) && x.cols.every(Array.isArray)));
const load = k => { try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
function current(){
  const r = load(KEY);
  if (valid(r) && r.ver > window.LESSONS.ver){
    window.REMOTE_VOICE = {base: BASE, keys: new Set(load(VKEY) || [])};
    return r;
  }
  return window.LESSONS;
}
async function update(){
  try{
    const d = parse(await (await fetch(BASE + 'lessons.js', {cache:'no-store'})).text());
    if (!valid(d) || d.ver <= window.LESSONS.ver) return;
    const v = await (await fetch(BASE + 'voice/index.js', {cache:'no-store'})).text();
    const keys = JSON.parse(v.slice(v.indexOf('['), v.lastIndexOf(']') + 1));
    localStorage.setItem(VKEY, JSON.stringify(keys.filter(k=>/^[0-9a-f]{8}$/.test(k))));
    localStorage.setItem(KEY, JSON.stringify(d));
  }catch(e){}                                   // offline: keep what we have
}
window.LessonData = {current, update, valid, parse};
if (location.protocol === 'file:' && !navigator.webdriver) setTimeout(update, 4000);
})();
