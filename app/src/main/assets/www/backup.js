/* Záloha postupu (v Pro rodiče): odešle se jako text (e-mail, Disk…) a dá se vložit zpět třeba v novém telefonu. */
(function(){
'use strict';
const A = window.App, $ = s => document.querySelector(s), native = window.AndroidTTS;
const skip = k => !k.startsWith('mat_') || k.startsWith('mat_remote');
function pack(){
  const data = {};
  for (let i=0;i<localStorage.length;i++){ const k = localStorage.key(i); if (!skip(k)) data[k] = localStorage.getItem(k); }
  return JSON.stringify({app:'ayra', v:1, data});
}
// returns false (and changes nothing) when the text is not a whole backup
function restore(text){
  let d;
  try{
    d = JSON.parse(text.trim());
    if (d.app !== 'ayra' || d.v !== 1 || !Object.keys(d.data).length) return false;
    for (const [k,v] of Object.entries(d.data)){ if (skip(k)) return false; JSON.parse(v); }
  }catch(e){ return false; }
  Object.keys(localStorage).filter(k=>!skip(k)).forEach(k=>localStorage.removeItem(k));
  Object.entries(d.data).forEach(([k,v])=>localStorage.setItem(k, v));
  return true;
}
$('#parent').insertAdjacentHTML('beforeend', `
  <div class="lcard"><h4>💾 Záloha postupu</h4>
    <small class="pnote">Uložte si zálohu (třeba do e-mailu). Pro obnovení vložte celý její text do pole a potvrďte. Nahrávky z logopedie v ní nejsou.</small>
    <button class="pclear" id="bkSave">Uložit zálohu</button>
    <textarea id="bkText" rows="3" placeholder="sem vložte text zálohy"></textarea>
    <button class="pclear" id="bkLoad">Obnovit ze zálohy</button>
    <small class="pnote" id="bkMsg"></small></div>`);
const msg = t => { $('#bkMsg').textContent = t; };
$('#bkSave').addEventListener('click', async ()=>{
  const t = pack();
  if (native && native.share){ native.share(t); return; }
  try{ await navigator.clipboard.writeText(t); msg('Záloha je zkopírovaná do schránky.'); }
  catch(e){ $('#bkText').value = t; msg('Zkopírujte text z pole.'); }
});
$('#bkLoad').addEventListener('click', ()=>{
  const t = $('#bkText').value;
  if (!confirm('Nahradit současný postup zálohou?')) return;
  if (restore(t)) location.reload(); else msg('Tohle není celá záloha. Nic se nezměnilo.');
});
A.backup = {pack, restore};
})();
