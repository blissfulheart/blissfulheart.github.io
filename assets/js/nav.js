const links = [...document.querySelectorAll('nav a[href^="#"]:not([href="#top"])')];
function selectLink(){
  const active = links.find(a=>a.hash===location.hash)||links[0];
  for(const a of links) {
    if(a===active)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
selectLink();
window.addEventListener('hashchange',selectLink);

const avatar = document.querySelector('.author__avatar');
const view = document.querySelector('#portrait-view');
if (avatar && view) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  avatar.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse') return;
    const box = avatar.getBoundingClientRect();
    const x = (event.clientX-box.left)/box.width;
    const y = (event.clientY-box.top)/box.height;
    avatar.style.setProperty('--x',x*100+'%');
    avatar.style.setProperty('--y',y*100+'%');
    avatar.style.setProperty('--rx',(0.5-y)*13+'deg');
    avatar.style.setProperty('--ry',(x-0.5)*13+'deg');
  });
  avatar.addEventListener('click', () => {
    if (!view.querySelector('img')) view.append(avatar.querySelector('img').cloneNode());
    view.showModal();
  });
  view.addEventListener('click', e => { if (e.target===view) view.close(); });
}
