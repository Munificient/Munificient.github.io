(function(){
var $=function(s){return document.querySelector(s)}, E=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
var tags=function(a){return '<ul class="tags">'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'};
// ---- visual mocks (animated stand-ins until a real video is dropped in assets/videos/)
function mock(v){
 var n=function(k,f){var s='';for(var i=0;i<k;i++)s+=f(i);return s};
 if(v==='terminal')return '<canvas class="term"></canvas><div class="tick"><b>BTC</b><b>ETH</b><b>SOL</b><b>XRP</b></div>';
 if(v==='dash')return '<div class="mk"><div class="kp">'+n(4,function(i){return '<i style="animation-delay:'+i*.3+'s"></i>'})+'</div><div class="bars">'+n(10,function(i){return '<i style="--h:'+(35+(i*37%60))+'%;animation-delay:'+i*.2+'s"></i>'})+'</div></div>';
 if(v==='sheet')return '<div class="mk sheet">'+n(7,function(i){return '<div class="row" style="animation-delay:'+i*.5+'s"><i></i><i></i><i></i><u>✓</u></div>'})+'</div>';
 if(v==='page')return '<div class="mk"><div class="scr"><i class="h"></i><i class="b"></i><div class="two"><i></i><i></i></div><i class="h"></i><div class="two"><i></i><i></i></div><i class="b"></i></div></div>';
 if(v==='resp')return '<div class="mk"><div class="rw">'+n(4,function(){return '<i></i>'})+'</div></div>';
 return '<div class="mk pr">'+n(3,function(i){return '<i style="animation-delay:'+i*1.2+'s"></i>'})+'</div>';
}
// ---- render sections
var P=$('#proj');
DATA.projects.forEach(function(p,i){
 var a=E('article','proj reveal');
 var primaryLink=p.links&&p.links.length?p.links[0][1]:'';
 var shot=p.img?'<img class="shot" src="'+p.img+'" alt="'+p.title+' preview" loading="lazy" onerror="this.remove()">':'';
 var mediaInner='<div class="bar"><b></b><b></b><b></b><span>'+p.vid+'</span></div><div class="screen">'+mock(p.viz)+'</div>'+shot+'<video muted loop playsinline preload="none"></video>';
 var mediaBox=primaryLink?'<a class="media" href="'+primaryLink+'" target="_blank" rel="noopener" aria-label="Open '+p.title+'" data-v="assets/videos/'+p.vid+'.mp4">'+mediaInner+'</a>':'<div class="media" data-v="assets/videos/'+p.vid+'.mp4">'+mediaInner+'</div>';
 a.innerHTML=mediaBox+
 '<div class="info"><p class="mono">Project 0'+(i+1)+'</p><h4>'+p.title+'</h4><p class="d">'+p.desc+'</p>'+tags(p.tags)+
 (p.links.length?'<div class="links">'+p.links.map(function(l){return '<a href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+' ↗</a>'}).join('')+'</div>':'')+'</div>';
 P.appendChild(a);
});
DATA.exp.forEach(function(x){$('#exp').appendChild(E('li','',
 '<time>'+x.d+'</time><h4>'+x.t+' <small>· '+x.o+'</small></h4><ul>'+x.b.map(function(b){return '<li>'+b+'</li>'}).join('')+'</ul>'))});
DATA.lead.forEach(function(x){$('#lead').appendChild(E('article','card','<h4>'+x[0]+'</h4><p class="mono sm">'+x[1]+'</p><p>'+x[2]+'</p>'))});
DATA.skills.forEach(function(x){$('#skl').appendChild(E('div','card','<h4>'+x[0]+'</h4>'+tags(x[1])))});
DATA.edu.forEach(function(x){$('#edu').appendChild(E('article','card','<h4>'+x[0]+'</h4><p class="mono sm">'+x[1]+'</p><p>'+x[2]+'</p>'+(x[3]?'<div class="links"><a href="'+x[3]+'" target="_blank" rel="noopener">View certificate ↗</a></div>':'')))});
$('#year').textContent=new Date().getFullYear();
// ---- theme + menu
var root=document.documentElement;
try{var s=localStorage.getItem('theme');if(s)root.dataset.theme=s}catch(e){}
$('#theme').onclick=function(){var t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
var m=$('#menu');$('#burger').onclick=function(){m.classList.toggle('open')};m.onclick=function(){m.classList.remove('open')};
// ---- typing
var roles=['Full-Stack Developer','Tech-Product Analyst','React Engineer','SQL & Data Storyteller'],ri=0,ci=0,del=false,ty=$('#typed');
(function tick(){var w=roles[ri];ci+=del?-1:1;ty.textContent=w.slice(0,ci);var d=del?35:80;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=300}setTimeout(tick,d)})();
// ---- terminal canvas
document.querySelectorAll('canvas.term').forEach(function(c){
 var x=c.getContext('2d'),w=c.width=520,h=c.height=320,col=['#5eead4','#818cf8','#f472b6','#fbbf24'],n=70,S=col.map(function(_,i){return[60+i*60]});
 setInterval(function(){x.clearRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.06)';for(var g=0;g<h;g+=40){x.beginPath();x.moveTo(0,g);x.lineTo(w,g);x.stroke()}
  S.forEach(function(a,i){a.push(Math.max(15,Math.min(h-15,a[a.length-1]+(Math.random()-.5)*16)));if(a.length>n)a.shift();
   x.beginPath();a.forEach(function(v,j){x[j?'lineTo':'moveTo'](j*w/(n-1),v)});x.strokeStyle=col[i];x.lineWidth=2;x.stroke()})},120)});
// ---- video upgrade: if a real clip exists it fades in over the animation
document.querySelectorAll('.media').forEach(function(md){var v=md.querySelector('video');v.dataset.src=md.dataset.v;
 v.addEventListener('loadeddata',function(){v.classList.add('ok')});v.addEventListener('error',function(){v.remove()})});
// ---- observers: reveal, count-up, video play/pause
var io=new IntersectionObserver(function(es){es.forEach(function(e){var t=e.target;
 if(t.classList.contains('reveal')&&e.isIntersecting){t.classList.add('in')}
 if(t.classList.contains('media')){var v=t.querySelector('video');if(v){if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play&&v.play().catch(function(){})}else v.pause()}}
 if(t.dataset&&t.dataset.count&&e.isIntersecting&&!t.done){t.done=1;var to=+t.dataset.count,s=t.dataset.suf||'',k=0,st=Math.max(1,to/50);
  var id=setInterval(function(){k=Math.min(to,k+st);t.textContent=Math.round(k).toLocaleString()+(k>=to?s:'');if(k>=to)clearInterval(id)},25)}
 })},{threshold:.15});
document.querySelectorAll('.reveal,.media,[data-count]').forEach(function(e){io.observe(e)});
// ---- scroll progress
addEventListener('scroll',function(){var d=document.documentElement;$('#progress').style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%'},{passive:true});
})();
