// A one-time bar for bringing private data into an app from the clipboard. Nothing is sent anywhere: it is saved on this device.
// <script src="../paste.js" data-tag="me|mv" data-keys="key,key"></script>
{
const me=document.currentScript,tag=me.dataset.tag,keys=me.dataset.keys.split(','),DONE='paste-done:'+keys[0];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const read=t=>{const m=String(t).match(new RegExp('#'+tag+'=([\\w-]+)'));if(!m)return false;
  try{const j=new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))),o=JSON.parse(j);
    if(!o||typeof o!=='object')return false;
    if(tag==='me')localStorage.setItem(keys[0],j);else{let n=0;for(const k of keys)if(typeof o[k]==='string'){localStorage.setItem(k,o[k]);n++}if(!n)return false}
    localStorage.setItem(DONE,'1');return true}catch(e){return false}};
if(!get(DONE)&&!(tag==='me'&&get(keys[0]))&&!location.hash.startsWith('#'+tag+'='))addEventListener('DOMContentLoaded',()=>{
  const b=document.createElement('div');b.id='pastebar';
  b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99;display:block!important;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 12px);background:#1c46c9;color:#fff;font:600 16px/1.35 system-ui,sans-serif;text-align:left';
  const B='font:inherit;border:0;border-radius:8px;padding:11px 14px;margin:8px 8px 0 0;';
  b.innerHTML='<div>Bring your data into this app: copy it first, then tap Paste.</div><button style="'+B+'background:#fff;color:#1c46c9">Paste</button><button style="'+B+'background:none;color:#fff;border:1px solid #fff">Not now</button>';
  const [p,x]=b.querySelectorAll('button'),say=b.firstChild,ok=()=>{history.replaceState(null,'',location.pathname);location.reload()};
  x.onclick=()=>{try{localStorage.setItem(DONE,'1')}catch(e){}b.remove()};
  p.onclick=async()=>{let t='';try{t=await navigator.clipboard.readText()}catch(e){}
    if(read(t))return ok();
    say.textContent=t?'That is not the right data for this app. Copy it again, then tap Paste.':'Press and hold in the box, then choose Paste.';
    if(!b.querySelector('textarea')){const a=document.createElement('textarea');a.style.cssText='display:block;width:100%;box-sizing:border-box;height:64px;margin-top:10px;border:0;border-radius:8px;padding:8px;font:16px system-ui;color:#111;background:#fff';a.oninput=()=>{if(read(a.value))ok()};say.after(a)}};
  document.body.append(b)});
}
