const $=s=>document.querySelector(s),p=profile;

document.title=p.name+' | '+p.university;
$('.brand').textContent=p.name;
$('h1').textContent=p.name;
if(p.photo){
 const img=new Image();img.src=p.photo;img.alt=p.name;
 $('.portrait').append(img);
}
$('.affiliation').textContent=['Undergraduate',p.college,p.university].join('\n');
for(const [title,href] of [['GitHub',p.github],['Email',p.email&&'mailto:'+p.email],['CV',p.cv]]){
 if(!href)continue;
 const a=document.createElement('a');a.href=href;
 a.textContent=title+' ↗';$('.contacts').append(a);
}
$('.intro p').textContent=p.intro;
$('.intro p+p').textContent=p.interests;
$('.edu h3').textContent=p.university;
$('time').textContent=p.year+' – Present';
$('#education p').textContent=p.college+' · Undergraduate';
for(const [id,items] of [['#research',p.research],['#papers',p.papers]]){
 $(id).hidden=!items.length;
 for(const item of items){
   const h=document.createElement('h3'),d=document.createElement('p');
   if(item.link)h.append(Object.assign(document.createElement('a'),{textContent:item.title+' ↗',href:item.link}));
   else h.textContent=item.title;
   d.textContent=item.text;$(id).append(h,d);
 }
}
$('#personal p').textContent=p.hobby;
$('footer').textContent='© '+new Date().getFullYear()+' '+p.name;
function highlight(){
 const active=location.hash||'#about';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===active));
}
window.addEventListener('hashchange',highlight);highlight();

