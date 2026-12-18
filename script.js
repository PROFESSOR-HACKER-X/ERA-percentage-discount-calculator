const $=id=>document.getElementById(id);
const labels={of:['Percent (%)','Value'],discount:['Discount (%)','Original price'],tax:['Tax / Tip (%)','Price before tax'],change:['Original value (A)','New value (B)'],what:['Value A','Value B']};
function fmt(n){return Number.isFinite(n)?n.toLocaleString(undefined,{maximumFractionDigits:2}):'—';}
function calc(){const mode=$('mode').value,a=parseFloat($('a').value),b=parseFloat($('b').value);
 $('labelA').textContent=labels[mode][0];$('labelB').textContent=labels[mode][1];
 if(!Number.isFinite(a)||!Number.isFinite(b)){$('result').textContent='—';$('formula').textContent='Enter both numbers';$('detail').textContent='';return;}
 let r,f,d;
 if(mode==='of'){r=a/100*b;f=a+'% of '+fmt(b);d=fmt(b)+' × '+a+' ÷ 100 = '+fmt(r);}
 else if(mode==='discount'){const save=a/100*b;r=b-save;f='You pay';d='You save '+fmt(save)+' on '+fmt(b)+' ('+a+'% off).';}
 else if(mode==='tax'){const extra=a/100*b;r=b+extra;f='Total to pay';d='Tax/tip amount is '+fmt(extra)+' on '+fmt(b)+'.';}
 else if(mode==='change'){if(a===0){$('result').textContent='—';$('formula').textContent='Original value cannot be 0';$('detail').textContent='';return;}r=(b-a)/Math.abs(a)*100;f=(r>=0?'Increase':'Decrease');d='From '+fmt(a)+' to '+fmt(b)+' is a change of '+fmt(b-a)+'.';r=Math.abs(r);}
 else{if(b===0){$('result').textContent='—';$('formula').textContent='Value B cannot be 0';$('detail').textContent='';return;}r=a/b*100;f=fmt(a)+' of '+fmt(b);d=fmt(a)+' ÷ '+fmt(b)+' × 100 = '+fmt(r)+'%';}
 $('result').textContent=fmt(r)+((mode==='change'||mode==='what')?'%':'');$('formula').textContent=f;$('detail').textContent=d;}
['mode','a','b'].forEach(id=>$(id).addEventListener('input',calc));calc();
