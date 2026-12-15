/* Address lookup via Adressevælger (Klimadatastyrelsen, CC BY 4.0). Returns {lat,lon,label} or null. */
(function(){
var B="https://adressevaelger.dk",TOK="adressevaelger123";
function utm32(E,N){ // ETRS89 / UTM32N -> lat/lon (GRS80 ~ WGS84)
  var a=6378137,f=1/298.257222101,k0=0.9996,e2=f*(2-f),ep2=e2/(1-e2);
  var x=E-500000,M=N/k0,mu=M/(a*(1-e2/4-3*e2*e2/64-5*e2*e2*e2/256));
  var e1=(1-Math.sqrt(1-e2))/(1+Math.sqrt(1-e2));
  var p=mu+(3*e1/2-27*Math.pow(e1,3)/32)*Math.sin(2*mu)+(21*e1*e1/16-55*Math.pow(e1,4)/32)*Math.sin(4*mu)+(151*Math.pow(e1,3)/96)*Math.sin(6*mu)+(1097*Math.pow(e1,4)/512)*Math.sin(8*mu);
  var s=Math.sin(p),c=Math.cos(p),t=s/c,C1=ep2*c*c,T1=t*t,N1=a/Math.sqrt(1-e2*s*s),R1=a*(1-e2)/Math.pow(1-e2*s*s,1.5),D=x/(N1*k0);
  var lat=p-(N1*t/R1)*(D*D/2-(5+3*T1+10*C1-4*C1*C1-9*ep2)*Math.pow(D,4)/24+(61+90*T1+298*C1+45*T1*T1-252*ep2-3*C1*C1)*Math.pow(D,6)/720);
  var lon=(D-(1+2*T1+C1)*Math.pow(D,3)/6+(5-2*C1+28*T1-3*C1*C1+8*ep2+24*T1*T1)*Math.pow(D,5)/120)/c;
  return [lat*180/Math.PI,9+lon*180/Math.PI];
}
async function j(u){var r=await fetch(u);if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
window.adrFind=async function(q){
  if(!/\d/.test(q))return null; // street + house number needed; town/street-only is not supported
  var s=await j(B+"/soeg?max=5&token="+TOK+"&tekst="+encodeURIComponent(q));
  var f=(s.fund||[]).filter(function(x){return x.type==="adresse"||x.type==="husnummer"})[0];
  if(!f)return null;
  var hid=f.husnummerId||f.id;
  var h=await j(B+"/husnumre?token="+TOK+"&id_lokalids="+encodeURIComponent(hid));
  var k=h.husnumre&&h.husnumre[0]&&h.husnumre[0].adgangspunkt&&h.husnumre[0].adgangspunkt.koordinater;
  if(!k)return null;
  var ll=utm32(k.x,k.y);
  return {lat:ll[0],lon:ll[1],label:f.titel};
};
})();
