
// EDIT HERE: number with country code, digits only; photos as {"Product name":"images/file.webp"}
const WHATSAPP='', PHOTOS={'Cookie tin box':'images/photo-01.webp','Signature cake':'images/photo-02.webp','Fudge brownie':'images/photo-03.webp','Chunk cookie':'images/photo-04.webp','Biscoff cheesecake':'images/photo-05.webp','Tiramisu':'images/photo-06.webp'};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const wa=t=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const art=(k,n,a,b)=>`<div class="d ${k}" role="img" aria-label="${n}, placeholder" style="${a?`--a:${a};--b:${b}`:''}">${PHOTOS[n]?`<img loading="lazy" src="${PHOTOS[n]}" alt="${n}">`:'<i></i>'}</div>`;
const P=[['Signature cake','cake','Cakes','Soft layers, silky frosting, a generous finish.'],['Fudge brownie','brownie','Brownies','Crackled on top, dense and gooey inside.'],['Chunk cookie','cookie','Cookies','Crisp edge, soft centre, big chocolate pools.'],['Biscoff cheesecake','cheese','Cheesecakes','Creamy, with caramel biscuit spread and crumbs.'],['Tiramisu','tira','Desserts','Coffee-soaked layers under cocoa.']];
const card=(p,c)=>`<button class="${c}" data-p="${P.indexOf(p)}" data-cur="View">${art(p[1],p[0],p[4],p[5])}<span class="float"><b>${p[0]}</b><br><small>${p[3]}</small></span></button>`;
$('#track').innerHTML=P.slice(0,5).map(p=>card(p,'item')).join('');
const show=cat=>$('#grid').innerHTML=P.filter(p=>!cat||p[2]==cat).map(p=>`<article class="card" data-tilt><div class="art">${art(p[1],p[0],p[4],p[5])}</div><h3>${p[0]}</h3><p>${p[3]}</p><button class="btn" data-p="${P.indexOf(p)}">View details</button></article>`).join('');
const pills=(el,list,on)=>{el.innerHTML=list.map((x,i)=>`<button aria-pressed="${!i}">${x}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;[...el.children].forEach(c=>c.setAttribute('aria-pressed',c==b));on(b.textContent)}};
pills($('#filters'),['All','Cakes','Brownies','Cookies','Cheesecakes'],v=>show(v=='All'?'':v));show('');

const F={'Vanilla':['#f0d08c','#fff1d8'],'Chocolate':['#6b3d22','#2a150b'],'Red velvet':['#9e2334','#fff1e4'],'Butterscotch':['#c9893f','#ebc956'],'Strawberry':['#e58c94','#f8cdd0']};
const O={'Cake type':['Classic layer','Bento','Tiered','Cheesecake'],Flavour:Object.keys(F),Size:['Small','Medium','Large','Party'],Occasion:['Birthday','Anniversary','Wedding','Just because']};
const TYPEART={"Tiered": {"Vanilla": "images/photo-07.webp", "Chocolate": "images/photo-08.webp", "Red velvet": "images/photo-09.webp", "Butterscotch": "images/photo-10.webp", "Strawberry": "images/photo-11.webp"}, "Cheesecake": {"Vanilla": "images/photo-12.webp", "Chocolate": "images/photo-13.webp", "Red velvet": "images/photo-14.webp", "Butterscotch": "images/photo-15.webp", "Strawberry": "images/photo-16.webp"}},S={},CAKEART={'Vanilla':'images/photo-17.webp','Chocolate':'images/photo-18.webp','Red velvet':'images/photo-19.webp','Butterscotch':'images/photo-20.webp','Strawberry':'images/photo-21.webp'};
function update(){
$('#preview').innerHTML=`<div class="d"><img src="${(TYPEART[S['Cake type']]||CAKEART)[S.Flavour]}" alt="${S.Flavour} cake illustration" style="object-fit:contain"></div>`;$('#preview').firstChild.style.scale={Small:.75,Medium:.88,Large:1,Party:1.08}[S.Size];
const all={...S,Message:$('#msg').value||'None',Notes:$('#extra').value||'None'};
const dl=$('#sum');dl.textContent='';for(const[x,y]of Object.entries(all)){const t=document.createElement('dt'),d=document.createElement('dd');t.textContent=x;d.textContent=y;dl.append(t,d)}
$('#wa').href=wa('Hi CakeA’more! I would like to enquire about a custom cake.\n'+Object.entries(all).map(e=>e.join(': ')).join('\n'))}
for(const[n,l]of Object.entries(O)){const f=document.createElement('fieldset');f.innerHTML=`<legend>${n}</legend><div class="pills"></div>`;$('#opts').append(f);S[n]=l[0];pills(f.lastChild,l,v=>{S[n]=v;update()})}
$('#msg').oninput=$('#extra').oninput=update;update();

$('#wall').innerHTML=[['The birthday cake was soft, fresh and not too sweet. Gone in one sitting!',-6],['Those brownies are dangerously fudgy. I had to hide the last one.',4],['Our anniversary cake looked just the way we had imagined it.',-2],['Sent a box to a friend and got a very happy phone call.',7]].map(r=>`<blockquote class="note" data-tilt style="--r:${r[1]}deg"><p>${r[0]}</p><small>Sample review, not from a real customer</small></blockquote>`).join('');

let box=[];const G=[...P.slice(0,5),['Cookie tin box','box']],MAX=8;
$('#picks').innerHTML=G.map((p,i)=>`<button class="pick" data-g="${i}" data-cur="Add">${art(p[1],p[0])}<b>${p[0]}</b><span class="qty" hidden></span></button>`).join('');
function draw(){$('#box').innerHTML=box.map((p,i)=>`<button class="slot" data-i="${i}" aria-label="Remove ${p[0]}">${art(p[1],p[0])}</button>`).join('');
$$('.qty').forEach((e,i)=>{const q=box.filter(p=>p==G[i]).length;e.textContent=q;e.hidden=!q});
const c={};box.forEach(p=>c[p[0]]=(c[p[0]]||0)+1);const t=Object.entries(c).map(([n,q])=>n+' × '+q).join(', ');
$('#count').textContent=box.length==MAX?'Your box is full':box.length?box.length+' in the box':'Nothing in here yet';
$('#giftwa').href=wa('Hi CakeA’more! I would like to enquire about a gift box'+(t?': '+t:'.'))}
draw();
$('#wafoot').href=wa('Hi CakeA’more!');

addEventListener('click',e=>{const t=e.target.closest('[data-p],[data-g],[data-i]');
if(t){const d=t.dataset;if(d.p){const p=P[d.p];$('#dbody').innerHTML=art(p[1],p[0],p[4],p[5])+`<h3>${p[0]}</h3><p>${p[3]} Price, sizes and availability are shared on enquiry.</p>`;$('#dwa').href=wa('Hi CakeA’more! Please share details about: '+p[0]);$('#dlg').showModal()}
else{if(d.g&&box.length<MAX)box.push(G[d.g]);if(d.i)box.splice(d.i,1);draw()}}
if(e.target.closest('#links a')||e.target.id=='burger'){const o=e.target.id=='burger'&&!$('#links').classList.contains('open');$('#links').classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o)}});
$('#close').onclick=()=>$('#dlg').close();

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:821px) and (min-height:561px)'),strip=$('.strip'),track=$('#track');
function scroll(){const y=scrollY,h=innerHeight;$('nav').classList.toggle('on',y>30);
if(wide.matches){const d=Math.max(0,track.scrollWidth-innerWidth);strip.style.height=d+h+'px';track.style.transform=`translateX(${-Math.min(d,Math.max(0,y-strip.offsetTop))}px)`}else track.style.transform='';
if(calm)return;$$('[data-y]').forEach(e=>e.style.translate=`0 ${y<h*1.5?y*e.dataset.y:0}px`);
const r=$('#contact').getBoundingClientRect().top/h;$$('[data-x]').forEach(e=>e.style.translate=`${Math.max(0,r)*e.dataset.x*30}vw 0`);
}
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();

if(matchMedia('(pointer:fine)').matches&&!calm){const c=$('#cur');let x=0,y=0,cx=0,cy=0;
addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;const t=e.target.closest('[data-cur]');c.classList.toggle('big',!!t);c.textContent=t?t.dataset.cur:'';
$$('.btn').forEach(b=>{const r=b.getBoundingClientRect(),dx=x-r.x-r.width/2,dy=y-r.y-r.height/2,near=Math.hypot(dx,dy)<r.width*.7;b.style.transform=near?`translate(${dx*.18}px,${dy*.25}px)`:''});
$$('[data-tilt]').forEach(k=>{const r=k.getBoundingClientRect(),dx=(x-r.x)/r.width-.5,dy=(y-r.y)/r.height-.5;k.style.transform=Math.abs(dx)<.5&&Math.abs(dy)<.5?`rotateY(${dx*9}deg) rotateX(${-dy*9}deg)`:''})});
(function loop(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})()}
{const btn=$('#bite'),cv=btn.firstChild,g=cv.getContext('2d'),imgs=FOOD.map(f=>Object.assign(new Image(),{src:f[1]}));
let item=0,n=0,timer,busy=false,seen=true;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=()=>{clearTimeout(timer);if(!still)timer=setTimeout(()=>seen&&!document.hidden?bite():wait(),3000)};
function load(){const im=imgs[item];if(!im.complete||!im.width)return im.onload=load;const k=Math.min(560/im.width,560/im.height),w=im.width*k,h=im.height*k;
g.globalCompositeOperation='source-over';g.clearRect(0,0,600,600);g.drawImage(im,300-w/2,300-h/2,w,h);n=0;$('#tag b').textContent=FOOD[item][0];btn.classList.remove('gone');busy=false;wait()}
function bite(){if(busy)return;
if(n==3){busy=true;clearTimeout(timer);btn.classList.add('gone');setTimeout(()=>{item=(item+1)%FOOD.length;load()},450);return}
const ang=[-.6,3.5,.5][n++],dx=Math.cos(ang),dy=Math.sin(ang),px=g.getImageData(0,0,600,600).data;
let x=300,y=300,c='#8a5433';for(let r=420;r>0;r-=4){const a=300+dx*r|0,b=300+dy*r|0,i=(b*600+a)*4;if(a>=0&&a<600&&b>=0&&b<600&&px[i+3]>200){x=a;y=b;c=`rgb(${px[i]},${px[i+1]},${px[i+2]})`;break}}
g.globalCompositeOperation='destination-out';const hole=(a,b,r)=>{g.beginPath();g.arc(a,b,r,0,7);g.fill()};
const cx=x+dx*35,cy=y+dy*35;hole(cx,cy,105);for(let i=0;i<11;i++){const t=ang+Math.PI+(i-5)*.27;hole(cx+Math.cos(t)*102,cy+Math.sin(t)*102,23)}
btn.classList.add('chomp');setTimeout(()=>btn.classList.remove('chomp'),160);
if(!still)for(let i=0;i<8;i++){const e=document.createElement('span');e.className='crumb';e.style.cssText=`left:${x/6}%;top:${y/6}%;background:${c}`;btn.append(e);e.animate([{},{transform:`translate(${dx*40+Math.random()*60-30}px,${90+Math.random()*90}px) rotate(200deg)`,opacity:0}],{duration:800,easing:'ease-in'}).onfinish=()=>e.remove()}
wait()}
btn.onclick=bite;new IntersectionObserver(es=>seen=es[0].isIntersecting).observe(btn);load()}
