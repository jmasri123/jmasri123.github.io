// Reads a nutrition label on the phone itself: the photo is never sent anywhere. Tesseract (Apache 2.0) turns the photo into text, parseLabel turns the text into numbers.
(()=>{
const DV={fat:78,sat:20,sod:2300,carb:275,fib:28,pro:50,ca:1300,fe:18,k:4700,d:20,mg:420,zn:11,a:900,c:90,e:15,b12:2.4};
const NAME={fat:/total\s*fat/,sat:/sat(?:urated|\.)?\s*fat/,sod:/sodium/,carb:/total\s*car[a-z]*\.?|\bca[a-z]{0,3}[ohy]{1,3}dr[a-z]*/,fib:/(?:dietary\s*)?fib(?:er|re)/,pro:/protein|\bp[a-z]{0,3}te[il1][a-z]{0,2}n?\b/,ca:/calcium/,fe:/\biron/,k:/pot(?:as+ium|as\.?|\.)/,d:/vit(?:amin|\.)?\s*d(?![a-z])/,mg:/magnesium/,zn:/\bzinc/,a:/vit(?:amin|\.)?\s*a(?![a-z])/,c:/vit(?:amin|\.)?\s*c(?![a-z])/,e:/vit(?:amin|\.)?\s*e(?![a-z])/,b12:/(?:vit(?:amin|\.)?\s*)?b\s?12/};
// Sugar alcohols and allulose carry almost no usable carbohydrate.
const FREE=/(?:sugar alcohols?|erythritol|allulose)\s*(\d+(?:\.\d+)?)\s*g/g;
const MG={sod:1,ca:1,fe:1,k:1,mg:1,zn:1,c:1,e:1},UG={a:1,d:1,b12:1};
function clean(t){
  return t.toLowerCase().replace(/[“”"|_~*]/g,' ').replace(/\bthsp\b/g,'tbsp').replace(/\b[o0]\s?(m?c?g|iu)\b/g,'0$1').replace(/([a-z])[o0](m?c?g)\b/g,'$1 0$2')
    .replace(/(\d)\s*[o]\s*(m?c?g)\b/g,'$10$2').replace(/[ \t]+/g,' ')}
function read(line,key){ // the number after a name, before the next name
  const m=line.match(NAME[key]);if(!m)return null;const rest=line.slice(m.index+m[0].length,m.index+m[0].length+34);
  if(/^\W{0,4}less\s*than\s*1\s*[g9]/.test(rest))return{v:0,u:'g',only:false,p:null,raw:'0'};
  const v=rest.match(/^[^\d%<]{0,8}<?\s*(\d+(?:[.,]\d+)?)\s*(mg|mcg|ug|µg|g|iu)?(?![\d.])\s*(%)?/);if(!v)return null;
  const after=rest.slice(v[0].length),p=v[3]?null:after.match(/^[^\d]{0,6}<?\s*(\d+)\s*%/);
  return{v:+v[1].replace(',','.'),u:v[2]||'',only:!!v[3],p:p?+p[1]:null,raw:v[1]}}
const kcal=x=>4*(x.pro||0)+4*Math.max(0,(x.carb||0)-(x.free||0))+9*(x.fat||0),round=n=>n%(n>50?10:5)===0,MAIN=['cal','fat','carb','pro','sod','g'];
// Do the calories agree with protein, carbs and fat? Fiber may count less.
const fits=r=>{if(!['cal','fat','carb','pro'].every(k=>r[k]!==undefined))return undefined;const a=kcal(r);return r.cal>=(a-2*(r.fib||0))*.8-12&&r.cal<=a*1.2+12};
const finish=r=>{r.fits=fits(r);r.count=MAIN.filter(k=>r[k]!==undefined).length;r.sure.cal=r.cal!==undefined&&round(r.cal)&&r.fits!==false;return r};
window.parseLabel=text=>{
  const t=clean(text),L=t.split(/\n+/).map(x=>x.trim()).filter(Boolean),r={},sure={};
  for(const k in NAME){let b=null;for(const l of L){if(k==='fat'&&/calories from/.test(l))continue;const x=read(l,k);if(!x)continue;x.q=x.p!==null&&x.u&&Math.abs((x.v)/DV[k]*100-x.p)<=2?2:x.u?1:0;if(!b||x.q>b.q)b=x}
    if(!b)continue;let v=b.v,ok=!!b.u&&!b.only&&(b.p===null||Math.abs(b.v/DV[k]*100-b.p)<=Math.max(2,b.p*.2)||!/^(fat|sat|sod|carb|fib)$/.test(k));
    if(b.only)v=b.v/100*DV[k],ok=b.v<=100;                             // "Calcium 15%"
    else if(b.u==='iu')v=k==='d'?v/40:k==='a'?v*.3:v;
    else if(b.u==='g'&&(MG[k]))v*=1000;else if(b.u==='g'&&UG[k])v=NaN;else if(b.u==='mg'&&(UG[k]))v*=1000;
    // A "g" read as 9 or 0 ("3g" as 39): dropped when the percentage says so.
    if(!b.u&&/^\d{2,}$/.test(b.raw)&&/[90]$/.test(b.raw)){const s=+b.raw.slice(0,-1);
      if(b.p!==null){const near=x=>Math.abs(x/DV[k]*100-b.p);if(near(s)<near(v)){v=s}ok=near(v)<=2}
      else r[k+'_alt']=s}
    else if(b.p!==null&&Math.abs(v/DV[k]*100-b.p)<=Math.max(2,b.p*.2))ok=true;
    if(!isNaN(v)){r[k]=v;sure[k]=ok}}
  // Calories: the big number, sometimes read with a gap ("1 30"). Labels round it to 5, above 50 to 10.
  for(let i=0;i<L.length&&r.cal===undefined;i++){const j=L[i].search(/calories(?! a day| per day| from)/);if(j<0||/2,?000 calories/.test(L[i]))continue;
    const m=L[i].slice(j+8).replace(/per serving/,'').match(/^[^\da-z%]{0,14}(\d(?: ?\d){0,3})(?![\d.]*\s*(?:%|[a-z]))/);if(m)r.cal=+m[1].replace(/ /g,'')}
  let free=0;for(const m of t.matchAll(FREE))free=Math.max(free,+m[1]);if(free&&r.carb>=free)r.free=free;
  // Numbers without a unit or a percentage: the reading that agrees with the calories.
  if(r.cal!==undefined){const K=['fat','carb','pro'].filter(k=>r[k+'_alt']!==undefined);let best=null;
    for(let b=0;b<1<<K.length;b++){const x={...r};K.forEach((k,i)=>{if(b>>i&1)x[k]=r[k+'_alt']});const d=Math.abs(kcal(x)-r.cal);if(!best||d<best.d)best={d,x}}
    for(const k of K)r[k]=best.x[k]}
  else if(r.pro_alt!==undefined&&r.pro>60)r.pro=r.pro_alt;
  for(const k in r)if(k.endsWith('_alt'))delete r[k];
  // Not found, or it does not fit the rest: another number near the word that does.
  if(['fat','carb','pro'].every(k=>r[k]!==undefined)&&!fits(r)){const want=kcal(r),c=[];
    L.forEach((l,i)=>{if(!/calories|per serving|serving/.test([L[i-1],l,L[i+1]].join(' ')))return;for(const m of l.matchAll(/(?<![\d.,])(\d ?\d{2}|\d{1,3})(?![\d.,]|\s*(?:m?c?g\b|%))/g))for(const n of[m[1].replace(' ',''),m[1].split(' ').pop()])c.push(+n)});
    const w=c.filter(n=>round(n)&&Math.abs(n-want)<=want*.12+5).sort((a,b)=>Math.abs(a-want)-Math.abs(b-want))[0];if(w!==undefined)r.cal=w}
  // Serving: its words and its weight.
  const i=L.findIndex(l=>/servin?g?\s*si[zs]/.test(l)),all=L.join('\n').replace(/\(\s*[li|]\s?(\d)/g,'(1$1'),near=i<0?'':L.slice(i,i+3).join(' ').replace(/\(\s*[li|]\s?(\d)/g,'(1$1');
  let g=(near+'\n'+all).match(/\(\s*(\d+(?:\.\d+)?)\s*(?:g|grams?|m[l1])\s*\)/);if(g)r.g=+g[1],sure.g=true;
  else if(g=near.match(/\b(\d+(?:\.\d+)?)\s*(?:g|grams?|m[l1])\b/))r.g=+g[1],sure.g=true;
  else if(g=(near+'\n'+all).match(/\((\d{1,3}(?:\.\d)?)[90q]\)/))r.g=+g[1];
  if(!r.g){delete r.g;delete sure.g}
  let s=i<0?'':(L[i].split(/si[zs]\w*\s*:?/).pop()+' '+(L[i+1]||''));s=s.replace(/[^\w./¼½¾⅓⅔ ()]/g,' ').replace(/amount.*|calories.*|servings per.*/,'');
  const q=s.match(/(\d+ \d\/\d|\d\/\d|\d+(?:\.\d+)?|[¼½¾⅓⅔])\s*(cups?|tbsp|tablespoons?|tsp|teaspoons?|cans?|scoops?|slices?|pieces?|packets?|sticks?|bars?|tablets?|capsules?|softgels?|eggs?|containers?|pouch(?:es)?|bottles?)\b/);
  if(q)r.serv=q[1]+' '+q[2];
  r.sure=sure;return finish(r)};
// "1/4 cup" and 40 g and "buckwheat" -> "¼ cup (40 g) buckwheat", the way the app writes and reads amounts.
window.labelText=(serv,g,name)=>{
  const F={'1/4':'¼','1/2':'½','3/4':'¾','1/3':'⅓','2/3':'⅔'};let s=String(serv||'').trim().toLowerCase().replace(/tablespoons?/,'tbsp').replace(/teaspoons?/,'tsp').replace(/^(\d+) (\d\/\d)/,(_,a,b)=>a+(F[b]||'')).replace(/^\d\/\d/,b=>F[b]||b).replace(/[,+]/g,' ').replace(/\s+/g,' ');
  if(!/^[\d¼½¾⅓⅔]/.test(s))s='1 '+(s||'serving');const n=String(name).trim().replace(/[,+]/g,' ').replace(/ or /gi,'/').replace(/\s+/g,' ');
  if(/^\d+(\.\d+)? ?g$/.test(s))return s.replace(/ ?g$/,' g')+' '+n;
  return s+(g?` (${Math.round(g)} g)`:'')+' '+n};
let worker=null;
const load=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.append(s)});
async function ready(tell){
  if(!window.Tesseract)await load('ocr/tesseract.min.js');
  const at=new URL('ocr/',location.href).href.split('#')[0];
  return worker=worker||await Tesseract.createWorker('eng',1,{workerPath:at+'worker.min.js',corePath:at,langPath:at,gzip:true,logger:m=>tell&&tell(m)})}
// The photo upright, gray, at a size the reader likes. Mode 1 evens out the light and turns light text on dark around.
function gray(img,mode,box){
  const W=img.width,H=img.height,b=box||[0,0,W,H],k=Math.min(3,2000/Math.max(b[2],b[3])),c=document.createElement('canvas');c.width=Math.round(b[2]*k);c.height=Math.round(b[3]*k);
  const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(img,b[0],b[1],b[2],b[3],0,0,c.width,c.height);
  const d=x.getImageData(0,0,c.width,c.height),p=d.data,w=c.width,h=c.height,n=w*h,y=new Uint8ClampedArray(n);for(let i=0;i<n;i++)y[i]=(p[i*4]*77+p[i*4+1]*150+p[i*4+2]*29)>>8;
  if(mode){const I=new Float64Array((w+1)*(h+1)),r=Math.round(Math.max(w,h)/28);for(let j=0;j<h;j++){let s=0;for(let i=0;i<w;i++){s+=y[j*w+i];I[(j+1)*(w+1)+i+1]=I[j*(w+1)+i+1]+s}}
    const o=new Uint8ClampedArray(n);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=Math.max(0,i-r),e=Math.min(w,i+r),f=Math.max(0,j-r),g=Math.min(h,j+r),m=(I[g*(w+1)+e]-I[f*(w+1)+e]-I[g*(w+1)+a]+I[f*(w+1)+a])/((e-a)*(g-f)),v=y[j*w+i];o[j*w+i]=m<95?255-Math.max(0,Math.min(255,(v-m)*2.2+40)):Math.max(0,Math.min(255,128+(v-m)*2.2+70))}y.set(o)}
  for(let i=0;i<n;i++)p[i*4]=p[i*4+1]=p[i*4+2]=y[i];x.putImageData(d,0,0);return c}
window.readLabel=async(img,tell)=>{
  const say=(a,b)=>tell&&tell(a,b),w=await ready(m=>m.status==='recognizing text'?say('Reading the label',m.progress):say('Getting ready',0));let best=null,box=null;const t0=Date.now();
  for(const[mode,crop]of[[0,0],[0,1],[1,1],[1,0]]){
    if(crop&&!box)continue;const c=gray(img,mode,crop?box:null),{data}=await w.recognize(c,{},{text:true,blocks:!box}),r=parseLabel(data.text);
    if(!box&&data.blocks){ // where the table is, for a closer second look
      const ws=data.blocks.flatMap(b=>b.paragraphs.flatMap(p=>p.lines)).filter(l=>/nutrition|supplement fac|calorie|total fat|protein|sodium|carb|cholest|daily value|serving/i.test(l.text)).map(l=>l.bbox);
      if(ws.length>2){const k=img.width/c.width,m=30,x0=Math.min(...ws.map(b=>b.x0))-m,y0=Math.min(...ws.map(b=>b.y0))-m,x1=Math.max(...ws.map(b=>b.x1))+m,y1=Math.max(...ws.map(b=>b.y1))+m*4,X=Math.max(0,x0)*k,Y=Math.max(0,y0)*k;
        const q=[X,Y,Math.min(img.width,x1*k)-X,Math.min(img.height,y1*k)-Y];if(q[2]*q[3]<img.width*img.height*.8)box=q}}
    if(!best)best=r;else{ // later looks fill what is missing, and replace what does not add up
      const take=r.fits&&!best.fits&&r.count>=best.count;const a=take?r:best,b=take?best:r;for(const k in b)if(k!=='sure'&&k!=='fits'&&k!=='count'&&a[k]===undefined){a[k]=b[k];a.sure[k]=b.sure[k]}
      for(const k in b.sure)if(b.sure[k]&&!a.sure[k]&&b[k]!==undefined){a[k]=b[k];a.sure[k]=true}
      best=finish(a)}
    if(best.count===6&&best.fits&&best.sure.cal&&best.sure.g||Date.now()-t0>20000)break}
  best.box=box;return best};
})();
