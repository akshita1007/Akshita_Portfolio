const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav-links');
function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation')}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
window.addEventListener('resize',()=>{if(innerWidth>780)closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeNav();toggle.focus()}});
const projects={
 executive:{category:'Enterprise AI integration · Agrawal Jain and Company',title:'AI-Powered ERP Chatbot Integration – Executive AI',description:'Contributed to the integration and development of Executive AI within the AJC ERP system to streamline organizational operations, automate data analysis and provide centralized conversational access to business information.',bullets:['Integrated an AI-powered chatbot into the ERP system for intelligent conversational access to organizational data.','Implemented department-wise and role-based access controls to limit information access to authorized users.','Developed ERP dashboards for newly onboarded employees and integrated them with the AI access workflow.','Worked on AI-powered data retrieval and analysis across HR, Attendance, Daily Working, FMS, Delegation and PMS.','Enabled chatbot queries for employee records, attendance, task assignments and performance-related data.','Integrated Google Sheets and Google Apps Script to retrieve, manage and validate ERP data.','Assisted in identifying data inconsistencies, missing records and discrepancies in generated reports.','Improved the chatbot experience through UI enhancements, functional testing and issue resolution.'],tags:['React.js','JavaScript','Google Apps Script','Google Sheets','REST API Integration','AI Chatbot','ERP Systems'],note:'The workflow illustration is conceptual. Internal ERP data, screenshots and unverified impact metrics are not included.'},
 vsk:{category:'Professional project · IIT Bhilai',title:'Vidya Samiksha Kendra (VSK)',description:'A statewide education-monitoring platform supporting school and education administrators.',bullets:['Built 40+ responsive and accessible user interface pages.','Contributed to a production React application for statewide education monitoring.','Worked with JavaScript, Material UI and API-driven interfaces.'],tags:['React.js','JavaScript (ES6+)','Material UI','REST APIs','HTML5','CSS3'],note:'Project description is based on my professional experience. Production screenshots and internal data are not included.'},
 activity:{category:'Professional project · IIT Bhilai',title:'Samagra Shiksha Activity',description:'An application for tracking government education schemes through dashboards, forms and reports.',bullets:['Developed interactive dashboards for tracking scheme activities.','Built forms and reporting interfaces driven by API data.','Focused on data visualization and usable interfaces.'],tags:['React.js','JavaScript (ES6+)','Material UI','REST APIs'],note:'Project description is based on my professional experience. Production screenshots and internal data are not included.'},
 fln:{category:'Professional project · IIT Bhilai',title:'Foundational Literacy & Numeracy (FLN)',description:'An education analytics application for understanding foundational learning outcomes.',bullets:['Built class-wise learning analytics UI for grades 1–5.','Visualized student performance using live API data.','Contributed frontend interfaces for educational reporting.'],tags:['React.js','JavaScript (ES6+)','Material UI','REST APIs','Data visualization'],note:'Project description is based on my professional experience. Production screenshots and internal data are not included.'},
 blood:{category:'Personal project · Full stack',title:'Blood Bank Management System',description:'A full-stack application for managing blood bank workflows with six core modules.',bullets:['Donor and recipient management.','Blood inventory, requests and allocation.','User management and an authenticated admin dashboard.'],tags:['PHP','JavaScript','HTML5','CSS3','Bootstrap','MySQL','XAMPP'],note:'Project-specific repository and demo links are not included.'},
 hospital:{category:'Personal project · Full stack',title:'Hospital Management System',description:'A full-stack application with nine core modules supporting hospital operations.',bullets:['Patient and doctor management.','Appointment scheduling and electronic medical records.','Billing and an admin dashboard.'],tags:['PHP','JavaScript','HTML5','CSS3','Bootstrap','MySQL','XAMPP'],note:'Project-specific repository and demo links are not included.'}
};
const dialog=document.querySelector('#case-dialog');
let trigger;
document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{
 const p=projects[btn.dataset.project];trigger=btn;
 document.querySelector('#case-category').textContent=p.category;
 document.querySelector('#case-title').textContent=p.title;
 document.querySelector('#case-description').textContent=p.description;
 document.querySelector('#case-note').textContent=p.note;
 const list=document.querySelector('#case-bullets');list.replaceChildren(...p.bullets.map(item=>{const li=document.createElement('li');li.textContent=item;return li}));
 const tags=document.querySelector('#case-tags');tags.replaceChildren(...p.tags.map(item=>{const span=document.createElement('span');span.textContent=item;return span}));
 dialog.showModal();document.querySelector('#close-dialog').focus();
}));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
document.querySelector('#dialog-done').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>trigger?.focus());

// Progressive enhancement: reveal content only once, when it enters view.
(function portfolioMotion(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches || !('IntersectionObserver' in window))return;
 const selectors=['.about-layout > div','.section-head','.experience','.project-sub','.enterprise-project','.project-card','.personal-card','.skill-card','.education-layout > div','.contact-inner > div'];
 const targets=[...document.querySelectorAll(selectors.join(','))];
 const revealObserver=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(!entry.isIntersecting)continue;
     const el=entry.target;
     if(el.classList.contains('reveal-pending')){
       el.classList.remove('reveal-pending');
       el.classList.add('reveal-ready');
     }
     const visual=el.querySelector('.vsk');
     if(visual){
       visual.querySelectorAll('.bars i').forEach((bar,i)=>bar.style.setProperty('--bar-delay',String(80+i*55)+'ms'));
       visual.classList.add('bars-ready');
     }
     revealObserver.unobserve(el);
   }
 },{threshold:0.08,rootMargin:'0px 0px 90px 0px'});
 targets.forEach(el=>{
   const siblings=[...el.parentElement.children].filter(child=>targets.includes(child));
   el.style.setProperty('--reveal-delay',Math.min(siblings.indexOf(el),2)*65+'ms');
   const rect=el.getBoundingClientRect();
   // Never hide content already in the viewport, including direct anchor visits.
   if(rect.top>=innerHeight && rect.bottom>0)el.classList.add('reveal-pending');
   revealObserver.observe(el);
 });
 // Restore revealed content on keyboard focus or a direct-link jump.
 document.addEventListener('focusin',event=>{
   const el=event.target.closest('.reveal-pending,.reveal-ready');
   if(el){el.classList.remove('reveal-pending','reveal-ready');revealObserver.unobserve(el)}
 });
 const numberObserver=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(!entry.isIntersecting)continue;
     numberObserver.unobserve(entry.target);
     animateNumber(entry.target);
   }
 },{threshold:.5});
 const active=new Map();
 function animateNumber(el){
   if(reduced.matches)return;
   const finalMarkup=el.innerHTML;
   const finalText=el.textContent.trim();
   const match=finalText.match(/^(~?)([\d,]+)(.*)$/);
   if(!match)return;
   const [,prefix,digits,suffix]=match;
   const target=Number(digits.replaceAll(',',''));
   if(!Number.isFinite(target))return;
   const value=document.createElement('span');
   value.setAttribute('aria-hidden','true');
   // Preserve the original accent color on the main impact card's plus sign.
   value.style.color='inherit';
   value.textContent=finalText;
   el.setAttribute('aria-label',finalText);
   el.replaceChildren(value);
   const start=performance.now(),duration=850;
   const finish=()=>{el.innerHTML=finalMarkup;el.removeAttribute('aria-label');active.delete(el)};
   function frame(now){
     if(reduced.matches){finish();return}
     const t=Math.min(1,(now-start)/duration),progress=1-Math.pow(1-t,3);
     value.textContent=prefix+Math.round(target*progress).toLocaleString('en-US')+suffix;
     if(t<1){active.set(el,{frame:requestAnimationFrame(frame),finish})}
     else finish();
   }
   active.set(el,{frame:requestAnimationFrame(frame),finish});
 }
 document.querySelectorAll('.impact-main strong,.impact-grid strong,.strip-grid strong').forEach(el=>numberObserver.observe(el));
 function stopMotion(){
   if(!reduced.matches)return;
   revealObserver.disconnect();numberObserver.disconnect();
   targets.forEach(el=>el.classList.remove('reveal-pending','reveal-ready'));
   active.forEach(item=>{cancelAnimationFrame(item.frame);item.finish()});
 }
 if(reduced.addEventListener)reduced.addEventListener('change',stopMotion);
})();

// Email contact: use a browser compose page rather than relying solely on mailto.
(function emailContact(){
 const emailDialog=document.getElementById('email-dialog');
 const close=document.getElementById('close-email');
 const copy=document.getElementById('copy-email');
 const address=document.getElementById('contact-email');
 const status=document.getElementById('copy-status');
 let emailTrigger=null;
 document.querySelectorAll('[data-email]').forEach(link=>link.addEventListener('click',event=>{
   // Preserve native browser behavior (new tab / modified click) and the link fallback.
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||typeof emailDialog.showModal!=='function')return;
   event.preventDefault();
   emailTrigger=link;
   status.textContent='';
   copy.textContent='Copy email';
   emailDialog.showModal();
   close.focus();
 }));
 close.addEventListener('click',()=>emailDialog.close());
 emailDialog.addEventListener('close',()=>emailTrigger?.focus());
 emailDialog.addEventListener('click',event=>{
   if(event.target!==emailDialog)return;
   const r=emailDialog.getBoundingClientRect();
   if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)emailDialog.close();
 });
 copy.addEventListener('click',async()=>{
   try{
     if(!navigator.clipboard?.writeText)throw new Error('Clipboard API unavailable');
     await navigator.clipboard.writeText(address.value);
   }catch{
     address.focus();address.select();address.setSelectionRange(0,address.value.length);
     let copied=false;
     try{copied=document.execCommand('copy')}catch{}
     if(!copied){status.textContent='Email selected. Press Ctrl+C (or Command+C) to copy.';return}
   }
   copy.textContent='Copied';
   status.textContent='Email address copied to clipboard.';
 });
 address.addEventListener('click',()=>address.select());
})();
