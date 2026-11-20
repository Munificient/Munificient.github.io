(function(){
var $=function(s){return document.querySelector(s)}, E=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
var tags=function(a){return '<ul class="tags">'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'};
function mock(v){
 var n=function(k,f){var s='';for(var i=0;i<k;i++)s+=f(i);return s};
 if(v==='terminal')return '<canvas class="term"></canvas><div class="tick"><b>BTC</b><b>ETH</b><b>SOL</b><b>XRP</b></div>';
 if(v==='dash')return '<div class="mk"><div class="kp">'+n(4,function(i){return '<i style="animation-delay:'+i*.3+'s"></i>'})+'</div><div class="bars">'+n(10,function(i){return '<i style="--h:'+(35+(i*37%60))+'%;animation-delay:'+i*.2+'s"></i>'})+'</div></div>';
 if(v==='sheet')return '<div class="mk sheet">'+n(7,function(i){return '<div class="row" style="animation-delay:'+i*.5+'s"><i></i><i></i><i></i><u>✓</u></div>'})+'</div>';
 if(v==='page')return '<div class="mk"><div class="scr"><i class="h"></i><i class="b"></i><div class="two"><i></i><i></i></div><i class="h"></i><div class="two"><i></i><i></i></div><i class="b"></i></div></div>';
 if(v==='resp')return '<div class="mk"><div class="rw">'+n(4,function(){return '<i></i>'})+'</div></div>';
 return '<div class="mk pr">'+n(3,function(i){return '<i style="animation-delay:'+i*1.2+'s"></i>'})+'</div>';
}
var P=$('#proj');
DATA.projects.forEach(function(p,i){
 var a=E('article','proj reveal');
 a.innerHTML='<div class="media" data-v="assets/videos/'+p.vid+'.mp4"><div class="bar"><b></b><b></b><b></b><span>'+p.vid+'</span></div><div class="screen">'+mock(p.viz)+'</div><video muted loop playsinline preload="none"></video></div>'+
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
var m=$('#menu');$('#burger').onclick=function(){m.classList.toggle('open')};m.onclick=function(){m.classList.remove('open')};
var roles=['Full-Stack Developer','Tech-Product Analyst','React Engineer','SQL & Data Storyteller'],ri=0,ci=0,del=false,ty=$('#typed');
(function tick(){var w=roles[ri];ci+=del?-1:1;ty.textContent=w.slice(0,ci);var d=del?35:80;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=300}setTimeout(tick,d)})();
var io=new IntersectionObserver(function(es){es.forEach(function(e){var t=e.target;
 if(t.classList.contains('reveal')&&e.isIntersecting){t.classList.add('in')}
 if(t.dataset&&t.dataset.count&&e.isIntersecting&&!t.done){t.done=1;var to=+t.dataset.count,s=t.dataset.suf||'',k=0,st=Math.max(1,to/50);
  var id=setInterval(function(){k=Math.min(to,k+st);t.textContent=Math.round(k).toLocaleString()+(k>=to?s:'');if(k>=to)clearInterval(id)},25)}
 })},{threshold:.15});
document.querySelectorAll('.reveal,[data-count]').forEach(function(e){io.observe(e)});
addEventListener('scroll',function(){var d=document.documentElement;$('#progress').style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%'},{passive:true});
})();
