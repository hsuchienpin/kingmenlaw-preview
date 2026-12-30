const menu=document.querySelector('.menu'),nav=document.querySelector('nav')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',String(on));menu.textContent=on?'收合':'選單'}
menu?.addEventListener('click',()=>toggle(!nav.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){toggle(false);menu.focus()}})
const q=document.querySelector('input'),cat=document.querySelector('select')
if(q){
 const posts=[...document.querySelectorAll('details')]
 function filter(){
 let count=0
 for(const d of posts){
 d.hidden=!d.textContent.toLowerCase().includes(q.value.trim().toLowerCase())||(cat.selectedIndex>0&&d.dataset.cat!==cat.value)
 if(!d.hidden)count++
 }
 document.querySelector('output').textContent=count?count+' 篇':'查無文章'
 }
 q.oninput=cat.onchange=filter
 for(const d of posts)d.querySelector('.fold').onclick=()=>{d.open=false;d.querySelector('summary').focus();d.scrollIntoView()}
 function openArticle(){let d=document.getElementById(location.hash.slice(1));if(d?.matches('details')){d.open=true;d.scrollIntoView()}}
 openArticle();window.addEventListener('hashchange',openArticle)
}
