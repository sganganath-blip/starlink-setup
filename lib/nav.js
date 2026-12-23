(function(){
 var L="en";
 try{var q=new URLSearchParams(location.search).get("lang"),s=localStorage.getItem("lang");var v=q||s;if(v==="da")L="da"}catch(e){}
 window.NAVLANG=L;
 var en=L==="en",T=function(e,d){return en?e:d};
 window.NT=T;
 var S={
  dish:'<path d="M4.5 9.5a8 4 30 0014 4.5 8 4 30 00-14-4.5z"/><path d="M11.5 12.5l-2 8.5M9 21h6"/><path d="M16 5.5l.8 1.6M19 7l-1.4 1.1"/>',
  sweep:'<path d="M3 17a9 9 0 0118 0"/><path d="M12 17V9"/><circle cx="12" cy="17" r="1.4"/><path d="M5.5 20.5h13"/>',
  cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  sat:'<rect x="9.5" y="9.5" width="5" height="5" rx="1" transform="rotate(45 12 12)"/><path d="M4 8l4 4-2 2-4-4zM16 12l4 4-2 2-4-4z" transform="translate(1.2 -.4)"/>',
  pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  locate:'<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="1.8"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M15 5l-7 7 7 7"/>',
  right:'<path d="M9 5l7 7-7 7"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'
 };
 window.ic=function(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+S[n]+'</svg>'};
 var IC=window.ic;
 var P=[["./","index.html","dish",T("Dish aim","Skålretning"),T("Which way and angle to point the dish","Hvilken vej og vinkel skålen skal pege")],["place3d.html","place3d.html","cube",T("3D view","3D-visning"),T("Dish and nearby buildings in 3D, anywhere in the world","Skål og bygninger i nærheden i 3D, overalt i verden")],["sweep.html","sweep.html","sweep",T("Sky sweep","Himmel-sweep"),T("Scan the sky for obstacles with your phone camera","Scan himlen for forhindringer med telefonens kamera")]];
 var cur=location.pathname.split("/").pop()||"index.html";
 var home=/[?&]home\b/.test(location.search);
 var n=document.createElement("nav");n.id="gnav";n.setAttribute("aria-label",T("Pages","Sider"));
 var h='<a class="all" href="https://sganganath-blip.github.io/" style="font:600 12px system-ui,sans-serif;color:inherit;text-decoration:none;padding:6px 8px;opacity:.85;white-space:nowrap" title="All tools">‹ '+T("Tools","Værktøjer")+'</a><a class="brand" href="index.html?home" title="'+T("Start page","Startside")+'"><i>'+IC("dish")+'</i><span>Starlink</span></a><div class="tabs">';
 P.forEach(function(p){h+='<a href="'+p[0]+'" data-p="'+p[1]+'"'+(cur===p[1]&&!home?' class="on" aria-current="page"':'')+' title="'+p[4]+'">'+IC(p[2])+'<b>'+p[3]+'</b></a>'});
 n.innerHTML=h+'</div>';
 n.querySelector('[data-p="place3d.html"]').addEventListener("click",function(){var a=this;try{if(window.place3dQ&&cur!=="place3d.html")a.href="place3d.html"+window.place3dQ()}catch(e){}});
 var lb=document.createElement("button");
 lb.className="lang";lb.textContent=en?"DA":"EN";lb.title=en?"Dansk":"English";lb.setAttribute("aria-label",lb.title);
 lb.onclick=function(){
  try{localStorage.setItem("lang",en?"da":"en")}catch(e){}
  var u=new URL(location.href);u.searchParams.delete("lang");
  if(u.href===location.href)location.reload();else location.replace(u.href)};
 n.appendChild(lb);
 document.body.insertBefore(n,document.body.firstChild);
 document.body.classList.add("hasnav");

 window.welcome=function(cfg){
  var show=home||(!/[?&](lat|lon|go|q)=/.test(location.search)&&!location.hash);
  var w=document.createElement("div");w.id="welcome";w.hidden=!show;
  var s='<div class="wbar"><div class="brand"><i>'+IC(cfg.brandIcon)+'</i>'+cfg.brand+'</div><a href="https://sganganath-blip.github.io/" style="margin-left:auto;margin-right:10px;font:600 13px system-ui,sans-serif;color:inherit;text-decoration:none;opacity:.85">‹ '+T("All tools","Alle værktøjer")+'</a><a href="https://ithjem.dk/#contact" style="margin-right:10px;font:600 13px system-ui,sans-serif;color:inherit;text-decoration:none;opacity:.85">'+T("Contact","Kontakt")+'</a><button class="lang" id="wl">'+(en?"DA":"EN")+'</button></div><main><h1>'+cfg.title+'</h1><p class="lead">'+cfg.lead+'</p><button class="p go" id="wgo">'+cfg.cta+IC("arrow")+'</button><ol>';
  cfg.steps.forEach(function(x){s+='<li><i>'+IC(x[0])+'</i><div>'+x[1]+(x[2]?'<small>'+x[2]+'</small>':'')+'</div></li>'});
  s+='</ol><div class="more">';
  (cfg.more||[]).forEach(function(m){s+='<a href="'+m[0]+'">'+IC(m[1])+m[2]+'</a>'});
  s+='</div></main><div class="fine">'+(cfg.fine||"")+'</div>';
  w.innerHTML=s;document.body.appendChild(w);
  document.getElementById("wl").onclick=lb.onclick;
  document.getElementById("wgo").onclick=function(){w.hidden=true;if(cfg.start)cfg.start();setTimeout(function(){dispatchEvent(new Event("resize"))},60)};
 };

 window.guide=function(host,steps){
  var g=document.createElement("div");g.className="guide";g.setAttribute("aria-live","polite");
  g.innerHTML='<ol>'+steps.map(function(t,i){return '<li><span>'+(i+1)+'</span>'+t+'</li>'}).join("")+'</ol><p></p>';
  host.insertBefore(g,host.firstChild);
  var li=g.querySelectorAll("li"),p=g.querySelector("p");
  return {set:function(i,hint){li.forEach(function(e,j){e.className=j<i?"done":j===i?"now":"";if(j<i)e.firstChild.innerHTML=IC("check");else e.firstChild.textContent=j+1});p.textContent=hint||""},el:g};
 };

 window.camBar=function(host,views,go,visible){
  host.style.position="relative";
  var bar=document.createElement("div");bar.className="cbar";bar.setAttribute("role","group");
  var i=0,bs=[];
  function set(k){i=(k+views.length)%views.length;bs.forEach(function(b,j){b.classList.toggle("on",j===i)});go(views[i][0])}
  function mk(t,f,l){var b=document.createElement("button");b.innerHTML=t;b.setAttribute("aria-label",l||t);b.onclick=f;bar.appendChild(b);return b}
  mk(IC("left"),function(){set(i-1)},T("Previous view","Forrige visning"));
  views.forEach(function(v,j){bs.push(mk(v[1],function(){set(j)}))});
  mk(IC("right"),function(){set(i+1)},T("Next view","Næste visning"));
  host.appendChild(bar);
  ["pointerdown","pointermove","pointerup","wheel"].forEach(function(t){bar.addEventListener(t,function(e){e.stopPropagation()})});
  bs[0].classList.add("on");
  return {set:set,el:bar};
 };
})();
