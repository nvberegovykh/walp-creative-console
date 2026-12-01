const profileData={
 BIM:{text:'Keep views, sheets and model navigation within reach. Shape a profile around the tools you use every day.',keys:['View','Orbit','Layer','Undo']},
 '3D':{text:'Move around a scene, change perspective and reach your modeling commands without leaving the ball.',keys:['Orbit','Pan','Zoom','Frame']},
 Realtime:{text:'Put viewport movement, scene controls and playback on one calm, tactile surface.',keys:['Camera','Scene','Play','Record']},
 Audio:{text:'Scrub a timeline, adjust a parameter or trigger transport controls with deliberate physical input.',keys:['Scrub','Mix','Play','Mark']}
};
const keyIcons=['↻','▱','◇','✳'];
function renderProfile(name){
 const item=profileData[name]; if(!item)return;
 document.getElementById('profile-kicker').textContent=name;
 document.getElementById('profile-title').innerHTML=name+'<br>without breaking flow.';
 document.getElementById('profile-copy').textContent=item.text;
 document.querySelectorAll('.profile-tab').forEach(tab=>{const active=tab.dataset.profile===name;tab.classList.toggle('is-active',active);tab.setAttribute('aria-selected',String(active))});
 document.getElementById('key-layout').innerHTML=item.keys.map((key,index)=>'<span class="key '+(index===0?'key-active':'')+'"><b>'+keyIcons[index]+'</b><small>'+key+'</small></span>').join('');
}
renderProfile('BIM');
document.querySelectorAll('.profile-tab').forEach(tab=>tab.addEventListener('click',()=>renderProfile(tab.dataset.profile)));
const modal=document.getElementById('modal'),formView=document.getElementById('form-view'),successView=document.getElementById('success-view');
function openModal(){modal.hidden=false;formView.hidden=false;successView.hidden=true;document.body.style.overflow='hidden';document.getElementById('email').focus()}
function closeModal(){modal.hidden=true;document.body.style.overflow=''}
document.querySelectorAll('.join-trigger').forEach(button=>button.addEventListener('click',openModal));
document.getElementById('close-modal').addEventListener('click',closeModal);
document.getElementById('success-close').addEventListener('click',closeModal);
modal.addEventListener('mousedown',event=>{if(event.target===modal)closeModal()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.hidden)closeModal()});
document.getElementById('waitlist-form').addEventListener('submit',event=>{event.preventDefault();formView.hidden=true;successView.hidden=false;document.getElementById('success-close').focus()});
const menuToggle=document.getElementById('menu-toggle'),nav=document.getElementById('main-nav');
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('nav-open',open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('nav-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation')}));
