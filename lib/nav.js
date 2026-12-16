(function(){
 var L="en";
 try{var q=new URLSearchParams(location.search).get("lang"),s=localStorage.getItem("lang");var v=q||s;if(v==="da")L="da"}catch(e){}
 window.NAVLANG=L;
 var T=function(en,da){return L==="da"?da:en};
 var P=[["./","index.html",T("🛰️ Dish aim","🛰️ Skålretning"),T("Which way and angle to point the dish","Hvilken vej og vinkel skålen skal pege")],["sweep.html","sweep.html",T("🌤️ Sky sweep (test)","🌤️ Himmel-sweep (test)"),T("Scan the sky for obstacles with your phone camera","Scan himlen for forhindringer med telefonens kamera")],["place3d.html","place3d.html",T("🏙️ 3D view","🏙️ 3D-visning"),T("Dish and nearby buildings in 3D, anywhere in the world","Skål og bygninger i nærheden i 3D, overalt i verden")]];
 var cur=location.pathname.split("/").pop()||"index.html";
 var st=document.createElement("style");
 st.textContent="#gnav{display:flex;gap:6px;height:44px;box-sizing:border-box;padding:5px 8px;background:#070d18;border-bottom:1px solid #22304a;position:sticky;top:0;z-index:5000;font:14px system-ui,-apple-system,Segoe UI,Roboto,sans-serif}"+
 "#gnav a{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;color:#b8c6de;text-decoration:none;border:1px solid #22304a;border-radius:10px;background:#0e182b;font-weight:600;padding:0 6px;min-width:0}"+
 "#gnav a.on{background:#38bdf8;color:#04202e;border-color:transparent}"+
 "#gnav button{flex:none;width:46px;border:1px solid #22304a;border-radius:10px;background:#0e182b;color:#b8c6de;font-weight:700;font-size:13px;cursor:pointer;padding:0;min-height:0}"+
 "body.hasnav #app{height:calc(100dvh - 44px)}"+
 "@media(max-width:420px){#gnav a{font-size:12.5px;padding:0 3px}#gnav button{width:38px;font-size:12px}}";
 document.head.appendChild(st);
 var n=document.createElement("nav");n.id="gnav";n.setAttribute("aria-label",T("Pages","Sider"));
 P.forEach(function(p){var a=document.createElement("a");a.href=p[0];a.textContent=p[2];a.title=p[3];if(cur===p[1])a.className="on",a.setAttribute("aria-current","page");
  if(p[1]==="place3d.html"&&cur!==p[1])a.addEventListener("click",function(){try{if(window.place3dQ)a.href="place3d.html"+window.place3dQ()}catch(e){}});n.appendChild(a)});
 var lb=document.createElement("button");
 lb.textContent=L==="en"?"DA":"EN";lb.title=L==="en"?"Dansk":"English";lb.setAttribute("aria-label",lb.title);
 lb.onclick=function(){
  try{localStorage.setItem("lang",L==="en"?"da":"en")}catch(e){}
  var u=new URL(location.href);u.searchParams.delete("lang");
  if(u.href===location.href)location.reload();else location.replace(u.href)};
 n.appendChild(lb);
 document.body.insertBefore(n,document.body.firstChild);
 document.body.classList.add("hasnav");
})();
