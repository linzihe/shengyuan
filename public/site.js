const video=document.querySelector('video');
for(const button of document.querySelectorAll('[data-open]')){
 button.onclick=()=>{const dialog=document.getElementById(button.dataset.open);dialog.showModal();dialog.scrollTop=0;if(dialog.id==='film')video.play().catch(()=>{});};
}
for(const dialog of document.querySelectorAll('dialog')){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onclose=()=>{if(dialog.id==='film'){video.pause();video.currentTime=0;}};
}
const scenes=[['home','goose','我的日记，按日期翻阅记录'],['focus1','write','专注写，森林溪流中的日记'],['read','readgoose','解读，查看六轴图谱与证据卡']];
const tabs=[...document.querySelectorAll('[data-scene]')],screenImg=document.querySelector('#screen'),buddy=document.querySelector('#buddy');
let index=0,x;
function choose(i){
 index=(i+3)%3;
 const [screen,goose,alt]=scenes[index];
 tabs.forEach((btn,n)=>btn.setAttribute('aria-pressed',String(n===index)));
 screenImg.src='assets/'+screen+'.webp';screenImg.alt=alt;buddy.src='assets/'+goose+'.png';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 screenImg.animate([{opacity:.35}, {opacity:1}],{duration:330});
 buddy.animate([{transform:'translateY(0)'},{transform:'translateY(-6%) rotate(-5deg)'},{transform:'translateY(0)'}],{duration:380});
 }
}
tabs.forEach((t,i)=>{t.onclick=()=>choose(i); t.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){choose(index+(e.key==='ArrowLeft'?-1:1));tabs[index].focus()}}});
const art=document.querySelector('.art');
art.ontouchstart=e=>x=e.touches[0].clientX;
art.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)choose(index-Math.sign(dx))};

for(const btn of document.querySelectorAll('.copycode')){
 const code=btn.dataset.code;
 let timeout;
 async function copyCode(){
   try{
     await navigator.clipboard.writeText(code);
     btn.textContent='已复制 '+code;
     clearTimeout(timeout);
     timeout=setTimeout(()=>{btn.textContent='提取码 '+code},2000);
   }catch{btn.textContent='提取码 '+code;}
 }
 btn.addEventListener('click',copyCode);
 btn.previousElementSibling.addEventListener('click',copyCode);
}
