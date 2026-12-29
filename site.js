const header=document.querySelector('header'), toggle=document.querySelector('.menu'), nav=document.querySelector('nav');
function scrollStyle(){header.classList.toggle('scrolled',scrollY>45)}
scrollStyle();addEventListener('scroll',scrollStyle,{passive:true});
function expand(open){toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('visible',open)}
toggle.onclick=()=>expand(!nav.classList.contains('visible'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
const brief=document.querySelector('#brief');
if(brief){
 const result=document.querySelector('#result'), output=result.querySelector('textarea'),copy=document.querySelector('#copy'),mail=document.querySelector('#mail');
 const size=new URLSearchParams(location.search).get('range');
 if(['0','1','2'].includes(size))brief.elements.Size.value=['1″ – 4.9″','5″ – 10.4″','10.5″ – 25″'][size];
 brief.oninput=e=>{result.hidden=true;e.target.setCustomValidity('')};
 brief.onsubmit=e=>{
 e.preventDefault();
 for(const field of brief.querySelectorAll('[required]'))if(!field.value.trim()){field.setCustomValidity('Please enter a value.');field.reportValidity();return}
 const text='Custom touch display inquiry\n\n'+Array.from(new FormData(brief)).filter(([,v])=>v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n');
 output.value=text;copy.textContent='Copy Brief';document.querySelector('#save').href='data:text/plain;charset=utf-8,'+encodeURIComponent(text);
 mail.href='mailto:'+brief.dataset.mail+'?subject=Custom%20touch%20display%20inquiry&body='+encodeURIComponent(text);
 if(!brief.dataset.mail)mail.textContent='Open Email App (add recipient) ↗';
 result.hidden=false;result.scrollIntoView({block:'nearest'});
 };
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(output.value);copy.textContent='Copied'}catch{output.select();copy.textContent=document.execCommand('copy')?'Copied':'Select and copy'}};
}