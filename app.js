(function(){var K='dive-ai-v1',st={};try{st=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
var bx=[].slice.call(document.querySelectorAll('input[data-k]')),zs=[].slice.call(document.querySelectorAll('section.z'));
var cols=['#7dd3fc','#38bdf8','#818cf8','#c084fc','#fb923c'],names=['海面','光线带','暮光带','午夜带','深渊带'];
function upd(){var d=bx.filter(function(b){return b.checked}).length;document.getElementById('bar').style.width=(d/bx.length*100)+'%';
var nx=-1;zs.forEach(function(z,i){if(nx<0&&z.querySelector('input:not(:checked)'))nx=i});
var p=document.getElementById('pc'),g=document.getElementById('go');
p.textContent='进度 '+d+' / '+bx.length+'（'+Math.round(d/bx.length*100)+'%）';
if(d===0){g.textContent='开始下潜';g.href='#d0'}else if(nx<0){g.textContent='全部完成，回到海面';g.href='#top'}else{g.textContent='继续下潜 · 第 '+(nx+1)+' 层 '+names[nx];g.href='#d'+nx}}
bx.forEach(function(b){b.checked=!!st[b.dataset.k];b.addEventListener('change',function(){st[b.dataset.k]=b.checked?1:0;try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}upd()})});
function sc(){var m=innerHeight*.4,idx=0;zs.forEach(function(z,i){if(z.getBoundingClientRect().top<m)idx=i+1});
var gd=document.getElementById('gd'),gz=document.getElementById('gz');
if(idx===0){gd.textContent='0';gz.style.setProperty('--g',cols[0])}else{var z=zs[idx-1],r=z.getBoundingClientRect(),base=+z.querySelector('.dp').textContent.replace(/\D/g,''),nxt=idx<5?+zs[idx].querySelector('.dp').textContent.replace(/\D/g,''):6000;
var f=Math.min(1,Math.max(0,(m-r.top)/Math.max(1,r.height)));gd.textContent=Math.round(base+(nxt-base)*f);gz.style.setProperty('--g',cols[idx-1])}}
addEventListener('scroll',sc,{passive:true});upd();sc()})();
