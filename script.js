const $=i=>document.getElementById(i);
const S=(a,o={})=>({a:a.slice(),...o});
const sw=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
const rg=n=>[...Array(n).keys()];
const bk=b=>b.map((q,i)=>q.length?`[${i}] ${q.join(',')}`:'').filter(Boolean).join('   ');

function* qs(a,l,h,d){
  if(l>h)return;
  if(l==h){d.push(l);return}
  const p=a[h];let i=l;
  for(let j=l;j<h;j++){
    yield S(a,{c:[j],p:h,d:d.slice(),m:`Pivot is ${p}. Is ${a[j]} smaller?`});
    if(a[j]<p){sw(a,i,j);yield S(a,{s:[i,j],p:h,d:d.slice(),m:`${a[i]} is smaller than ${p}, move it to the left side`});i++}
  }
  sw(a,i,h);d.push(i);
  yield S(a,{s:[i,h],d:d.slice(),m:`Pivot ${p} is now in its final place`});
  yield* qs(a,l,i-1,d);yield* qs(a,i+1,h,d);
}
function* ms(a,l,r){
  if(l>=r)return;
  const m=(l+r)>>1;yield* ms(a,l,m);yield* ms(a,m+1,r);
  const L=a.slice(l,m+1),R=a.slice(m+1,r+1);let i=0,j=0,k=l;
  while(i<L.length||j<R.length){
    const t=j>=R.length||(i<L.length&&L[i]<=R[j]);
    const v=t?L[i++]:R[j++];a[k]=v;
    yield S(a,{r:[l,r],s:[k],m:`Merge: take ${v} from the ${t?'left':'right'} half`});k++;
  }
}

const A={
bubble:{n:'Bubble Sort',g:'Sorting',x:['O(n)','O(n²)','O(n²)','O(1)'],
t:'Compares neighbouring items and swaps them when they are out of order. After each pass, the biggest remaining value bubbles up to the end.',
*run(a){const n=a.length,d=[];for(let i=0;i<n-1;i++){for(let j=0;j<n-i-1;j++){yield S(a,{c:[j,j+1],d:d.slice(),m:`Compare ${a[j]} and ${a[j+1]}`});if(a[j]>a[j+1]){sw(a,j,j+1);yield S(a,{s:[j,j+1],d:d.slice(),m:'Out of order, swap them'})}}d.push(n-i-1)}d.push(0);yield S(a,{d,m:'Sorted'})}},
selection:{n:'Selection Sort',g:'Sorting',x:['O(n²)','O(n²)','O(n²)','O(1)'],
t:'Finds the smallest item in the unsorted part and puts it at the front. Repeat for each position until the list is sorted.',
*run(a){const n=a.length,d=[];for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){yield S(a,{c:[m,j],d:d.slice(),m:`Smallest so far is ${a[m]}. Checking ${a[j]}`});if(a[j]<a[m])m=j}if(m!=i){sw(a,i,m);yield S(a,{s:[i,m],d:d.slice(),m:`Put ${a[i]} at position ${i}`})}d.push(i)}d.push(n-1);yield S(a,{d,m:'Sorted'})}},
insertion:{n:'Insertion Sort',g:'Sorting',x:['O(n)','O(n²)','O(n²)','O(1)'],
t:'Builds a sorted section from the left. Each new item is slid backwards into its correct spot, like sorting playing cards in your hand.',
*run(a){const n=a.length;for(let i=1;i<n;i++){const k=a[i];let j=i-1;yield S(a,{c:[i],d:rg(i),m:`Take ${k} and insert it into the sorted part`});while(j>=0&&a[j]>k){a[j+1]=a[j];yield S(a,{s:[j+1],d:rg(i),m:`${a[j]} is bigger, shift it right`});j--}a[j+1]=k;yield S(a,{s:[j+1],d:rg(i+1),m:`Insert ${k} at position ${j+1}`})}yield S(a,{d:rg(n),m:'Sorted'})}},
quick:{n:'Quick Sort',g:'Sorting',x:['O(n log n)','O(n log n)','O(n²)','O(log n)'],
t:'Picks a pivot, moves smaller items to its left and bigger items to its right, then repeats on each side.',
*run(a){const d=[];yield* qs(a,0,a.length-1,d);yield S(a,{d:rg(a.length),m:'Sorted'})}},
counting:{n:'Counting Sort',g:'Sorting',x:['O(n+k)','O(n+k)','O(n+k)','O(k)'],
t:'Does not compare items. It counts how many times each value appears, then writes the values back in order. k is the largest value.',
*run(a){const n=a.length,mx=Math.max(...a),c=Array(mx+1).fill(0);const f=()=>'Counts: '+c.map((q,v)=>q?`${v}×${q}`:'').filter(Boolean).join('  ');
for(let i=0;i<n;i++){c[a[i]]++;yield S(a,{c:[i],m:`Count the value ${a[i]}`,x:f()})}
let k=0;for(let v=0;v<=mx;v++){while(c[v]>0){c[v]--;a[k]=v;k++;yield S(a,{s:[k-1],d:rg(k-1),m:`Write ${v} at position ${k-1}`,x:f()})}}yield S(a,{d:rg(n),m:'Sorted'})}},
radix:{n:'Radix Sort',g:'Sorting',x:['O(d(n+k))','O(d(n+k))','O(d(n+k))','O(n+k)'],
t:'Sorts numbers digit by digit, starting from the ones place. Each pass drops items into buckets 0 to 9 and collects them back in order.',
*run(a){const n=a.length,mx=Math.max(...a);for(let e=1;Math.floor(mx/e)>0;e*=10){const b=Array.from({length:10},()=>[]),nm=e==1?'ones':e==10?'tens':'×'+e;
for(let i=0;i<n;i++){const g=Math.floor(a[i]/e)%10;b[g].push(a[i]);yield S(a,{c:[i],m:`${nm} digit of ${a[i]} is ${g}`,x:bk(b)})}
let k=0;for(const q of b)for(const v of q){a[k]=v;yield S(a,{s:[k],m:`Collect ${v} from its bucket`,x:bk(b)});k++}}yield S(a,{d:rg(n),m:'Sorted'})}},
merge:{n:'Merge Sort',g:'Sorting',x:['O(n log n)','O(n log n)','O(n log n)','O(n)'],
t:'Splits the list in half again and again, then merges the sorted halves back together. Highlighted bars show the part being merged.',
*run(a){yield* ms(a,0,a.length-1);yield S(a,{d:rg(a.length),m:'Sorted'})}},
linear:{n:'Linear Search',g:'Searching',x:['O(1)','O(n)','O(n)','O(1)'],
t:'Checks each item from left to right until it finds the target or reaches the end. Works on any list.',
*run(a,t){for(let i=0;i<a.length;i++){yield S(a,{c:[i],m:`Is ${a[i]} equal to ${t}?`});if(a[i]==t){yield S(a,{f:[i],m:`Found ${t} at index ${i}`});return}}yield S(a,{m:`${t} is not in the list`})}},
binary:{n:'Binary Search',g:'Searching',x:['O(1)','O(log n)','O(log n)','O(1)'],
t:'Needs a sorted list. Checks the middle item and throws away the half that cannot contain the target. Repeat on what is left.',
*run(a,t){a.sort((x,y)=>x-y);yield S(a,{m:'Binary search needs a sorted list, so the list is sorted first'});let lo=0,hi=a.length-1;
while(lo<=hi){const m=(lo+hi)>>1;yield S(a,{r:[lo,hi],c:[m],m:`Middle is ${a[m]} at index ${m}. ${a[m]==t?'Match!':a[m]<t?'Too small, search the right half':'Too big, search the left half'}`});
if(a[m]==t){yield S(a,{f:[m],m:`Found ${t} at index ${m}`});return}if(a[m]<t)lo=m+1;else hi=m-1}yield S(a,{m:`${t} is not in the list`})}}
};

let cur='bubble',arr=[],gen=null,timer=null,steps=0;
const isSearch=()=>A[cur].g==='Searching';

function buildNav(){
  let h='';
  ['Sorting','Searching'].forEach(g=>{h+=`<h3>${g}</h3>`;
    Object.keys(A).filter(k=>A[k].g===g).forEach(k=>h+=`<button data-k="${k}">${A[k].n}</button>`)});
  h+='<button class="rand" data-k="random">Random algorithm</button>';
  $('nav').innerHTML=h;
  $('nav').onclick=e=>{const k=e.target.dataset.k;if(!k)return;
    pick(k==='random'?Object.keys(A)[Math.floor(Math.random()*9)]:k)};
}
function pick(k){
  cur=k;stop();
  document.querySelectorAll('nav button[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
  const a=A[k];$('nm').textContent=a.n;$('ds').textContent=a.t;
  $('cx').innerHTML=['Best','Average','Worst','Space'].map((l,i)=>`<div><dt>${l}</dt><dd>${a.x[i]}</dd></div>`).join('');
  $('tgw').style.display=isSearch()?'flex':'none';
  reset();
}
function newArr(){
  arr=Array.from({length:+$('sz').value},()=>1+Math.floor(Math.random()*99));
  $('tg').value=arr[Math.floor(Math.random()*arr.length)];reset();
}
function reset(){stop();gen=null;steps=0;draw(S(arr,{m:'Press Play or Step to begin'}))}
function draw(f){
  const a=f.a,mx=Math.max(...a,1),has=(x,i)=>x&&x.includes(i);
  $('bars').innerHTML=a.map((v,i)=>{let c='';
    if(f.d&&f.d.includes(i))c='done';
    if(f.r&&(i<f.r[0]||i>f.r[1]))c='out';
    if(f.p===i)c='piv';
    if(has(f.c,i))c='cmp';
    if(has(f.s,i))c='swp';
    if(has(f.f,i))c='fnd';
    return `<div class="bar ${c}" style="height:${v/mx*100}%"><span>${a.length<=24?v:''}</span></div>`}).join('');
  $('msg').textContent=f.m||'';$('aux').textContent=f.x||'';$('cnt').textContent=steps;
}
function step(){
  if(!gen)gen=A[cur].run(arr.slice(),+$('tg').value);
  const r=gen.next();
  if(r.done){stop();return false}
  steps++;draw(r.value);return true;
}
function start(){stop();timer=setInterval(()=>{if(!step())stop()},1200-110*$('sp').value);$('play').textContent='Pause'}
function stop(){clearInterval(timer);timer=null;$('play').textContent='Play'}

$('play').onclick=()=>timer?stop():start();
$('stp').onclick=()=>{stop();step()};
$('rst').onclick=reset;
$('new').onclick=newArr;
$('sz').oninput=newArr;
$('sp').oninput=()=>{if(timer)start()};
$('tg').oninput=reset;
$('app').onclick=()=>{
  const v=$('own').value.split(/[\s,]+/).filter(Boolean).map(Number);
  if(v.length<2||v.length>40||v.some(x=>!Number.isInteger(x)||x<1||x>99)){
    draw(S(arr,{m:'Enter 2 to 40 whole numbers from 1 to 99, separated by commas'}));return}
  arr=v;$('tg').value=v[0];reset();
};
buildNav();pick('bubble');newArr();

/* ---------- storage + accounts ---------- */
const LS={
  get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}
};
const key=n=>n.trim().toLowerCase();
const accts=()=>LS.get('pup_accts')||{};
const putAcct=a=>{const all=accts();all[key(a.name)]=a;return LS.set('pup_accts',all)};
const defaultTeam=()=>Array.from({length:5},(_,i)=>({n:'Member '+(i+1),r:'Role',p:''}));
let me=null,mode='in';
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const unhex=s=>new Uint8Array(s.match(/../g).map(x=>parseInt(x,16)));
async function hashPw(pw,salt){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations:150000,hash:'SHA-256'},k,256));
}
const ageOf=b=>{const d=new Date(b),t=new Date();let a=t.getFullYear()-d.getFullYear();
  const m=t.getMonth()-d.getMonth();if(m<0||(m==0&&t.getDate()<d.getDate()))a--;return a};
const err=t=>{$('aErr').textContent=t;return false};

/* ---------- sign in / create account ---------- */
$('aBday').max=new Date().toISOString().slice(0,10);
$('aBday').oninput=()=>{const b=$('aBday').value;$('aAge').value=b?ageOf(b)+' years old':''};
function setMode(m){
  mode=m;err('');
  document.querySelector('.up').hidden=m==='in';
  $('tIn').classList.toggle('on',m==='in');$('tUp').classList.toggle('on',m==='up');
  $('aGo').textContent=m==='in'?'Sign in':'Create account';
  $('aPw').autocomplete=m==='in'?'current-password':'new-password';
}
$('aShow').onchange=()=>{const t=$('aShow').checked?'text':'password';$('aPw').type=t;$('aPw2').type=t};
$('tIn').onclick=()=>setMode('in');$('tUp').onclick=()=>setMode('up');

function enter(welcome){
  $('auth').hidden=true;team=me.team;renderTeam();
  const age=ageOf(me.bday);
  $('whoTxt').textContent=`${me.name} · ${age} · ${me.gender}`;$('who').hidden=false;
  if(welcome){
    $('wTitle').textContent=`Welcome, ${me.name}!`;
    $('wInfo').textContent=`You are ${age} years old (${me.gender}), born ${new Date(me.bday+'T00:00').toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}. Pick an algorithm and press Play.`;
    $('wel').hidden=false;$('wGo').focus();
  }
}
$('authF').onsubmit=async e=>{
  e.preventDefault();
  const name=$('aName').value.trim(),pw=$('aPw').value;
  if(!window.crypto||!crypto.subtle)return err('Secure passwords need Live Server (127.0.0.1), localhost, or https. Open the site that way.');
  if(!name||!pw)return err('Enter your name and password.');
  const ex=accts()[key(name)];
  if(mode==='in'){
    if(!ex)return err('No account with that name on this device. Create one, or load your account file below.');
    if(await hashPw(pw,ex.salt)!==ex.hash)return err('Wrong password.');
    me=ex;
  }else{
    const b=$('aBday').value,g=$('aGen').value,age=ageOf(b);
    if(ex)return err('That name is already taken. Use Sign in.');
    if(pw.length<6)return err('Use a password with at least 6 characters.');
    if(pw!==$('aPw2').value)return err('The two passwords do not match.');
    if(!b||isNaN(age)||age<0||age>120)return err('Enter a valid birthday.');
    if(!g)return err('Choose your gender.');
    const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
    me={name,bday:b,gender:g,salt,hash:await hashPw(pw,salt),team:LS.get('pup_team')||defaultTeam()};
    if(!putAcct(me))return err('Could not save the account. Storage may be full.');
  }
  LS.set('pup_session',key(name));$('authF').reset();$('aAge').value='';$('aPw').type=$('aPw2').type='password';setMode('in');enter(true);
};
$('wGo').onclick=()=>{$('wel').hidden=true};
$('out').onclick=()=>{$('aShow').checked=false;$('aPw').type=$('aPw2').type='password';LS.del('pup_session');me=null;stop();$('who').hidden=true;$('wel').hidden=true;$('authF').reset();setMode('in');$('auth').hidden=false};

/* ---------- account file (move to another device) ---------- */
$('exp').onclick=()=>{
  const a=new Blob([JSON.stringify({pup:1,acct:me})],{type:'application/json'});
  const l=document.createElement('a');l.href=URL.createObjectURL(a);
  l.download=`pup-account-${key(me.name).replace(/\W+/g,'-')}.json`;l.click();URL.revokeObjectURL(l.href);
};
$('aImp').onchange=async()=>{
  const f=$('aImp').files[0];if(!f)return;
  try{
    const a=JSON.parse(await f.text()).acct;
    const ok=a&&['name','bday','gender','salt','hash'].every(k=>typeof a[k]==='string')&&/^[0-9a-f]+$/.test(a.salt)&&Array.isArray(a.team);
    if(!ok)throw 0;
    a.team=a.team.slice(0,40).map(m=>({n:String(m.n||''),r:String(m.r||''),p:String(m.p||'').startsWith('data:image/')?m.p:''}));
    if(!putAcct(a))return err('Could not save. Storage may be full.');
    $('aName').value=a.name;setMode('in');err('');
    $('aErr').textContent='Account loaded. Now enter your password and sign in.';$('aPw').focus();
  }catch(e){err('That is not a valid PUP account file.')}
  $('aImp').value='';
};

/* ---------- group members ---------- */
let team=[];
const saveTeam=()=>{if(me){me.team=team;if(!putAcct(me))alert('Could not save. Try a smaller photo.')}};
const initials=n=>n.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase()||'?';
function pic(f,cb){
  const r=new FileReader();
  r.onload=()=>{const im=new Image();im.onload=()=>{
    const s=240,c=document.createElement('canvas');c.width=c.height=s;
    const m=Math.min(im.width,im.height);
    c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);
    cb(c.toDataURL('image/jpeg',.85))};im.src=r.result};
  r.readAsDataURL(f);
}
function renderTeam(){
  const box=$('mem');box.innerHTML='';
  team.forEach((m,i)=>{
    const d=document.createElement('div');d.className='mb';
    const av=document.createElement('button');av.className='av';av.type='button';
    av.title='Upload profile picture';av.setAttribute('aria-label','Upload picture for '+m.n);
    if(m.p){const im=document.createElement('img');im.src=m.p;im.alt=m.n;av.append(im)}else av.textContent=initials(m.n);
    const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.hidden=true;
    av.onclick=()=>fi.click();
    fi.onchange=()=>{if(fi.files[0])pic(fi.files[0],u=>{m.p=u;saveTeam();renderTeam()})};
    const n=document.createElement('input');n.className='nmI';n.value=m.n;n.maxLength=40;n.setAttribute('aria-label','Member name');
    n.oninput=()=>{m.n=n.value;if(!m.p)av.textContent=initials(m.n);saveTeam()};
    const r=document.createElement('input');r.value=m.r;r.maxLength=40;r.setAttribute('aria-label','Role');
    r.oninput=()=>{m.r=r.value;saveTeam()};
    const x=document.createElement('button');x.className='rm';x.textContent='Remove';
    x.onclick=()=>{team.splice(i,1);saveTeam();renderTeam()};
    d.append(av,fi,n,r,x);box.append(d);
  });
}
$('addM').onclick=()=>{team.push({n:'New member',r:'Role',p:''});saveTeam();renderTeam()};
renderTeam();

/* ---------- restore session ---------- */
{const a=accts()[LS.get('pup_session')];if(a){me=a;enter(false)}}

/* ---------- start animation: a live bubble sort ---------- */
(function(){
  const N=18,box=$('introBars'),intro=$('intro');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('introT').innerHTML=[...'PUP Algo Lab'].map((c,i)=>`<span style="--i:${i}">${c===' '?'&nbsp;':c}</span>`).join('');
  box.innerHTML='<i></i>'.repeat(N);const bs=box.children;
  let a,j,done,pause=0,t;
  const mk=()=>{a=Array.from({length:N},()=>15+Math.random()*85);j=0;done=N};
  const draw=(c,s)=>{for(let k=0;k<N;k++){bs[k].style.height=a[k]+'%';bs[k].className=k>=done?'ok':k===s?'swp':k===c?'cmp':''}};
  mk();
  if(reduce){a.sort((x,y)=>x-y);done=0;draw(-1,-1)}else{
    draw(-1,-1);
    t=setInterval(()=>{
      if(done===0){draw(-1,-1);if(++pause>28){mk();pause=0;draw(-1,-1)}return}
      if(j>=done-1){done--;j=0;if(done<=1)done=0;draw(-1,-1);return}
      let s=-1;
      if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];s=j+1}
      draw(j,s);j++;
    },70);
  }
  document.body.classList.add('intro-on');
  const go=()=>{clearInterval(t);document.body.classList.remove('intro-on');intro.classList.add('out');
    setTimeout(()=>{intro.hidden=true;const f=$('aName');if(!$('auth').hidden)f.focus()},500);removeEventListener('keydown',kd)};
  const kd=e=>{if(e.key==='Enter')go()};
  $('introGo').onclick=go;addEventListener('keydown',kd);$('introGo').focus();
})();
