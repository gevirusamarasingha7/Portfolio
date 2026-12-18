(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const data = window.PORTFOLIO;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const make = (tag, className, text) => { const el = document.createElement(tag); if (className) el.className = className; if (text !== undefined) el.textContent = text; return el; };
  const icon = name => { const el = make('span', 'line-icon'); el.innerHTML = window.GS_ICONS[name] || window.GS_ICONS['code-2']; el.setAttribute('aria-hidden','true'); return el; };
  const image = (src, alt, className) => { const el = make('img', className); el.src = src; el.alt = alt; el.loading = 'lazy'; return el; };
  const action = (label, onClick, className = 'text-button') => { const b = make('button', className, label); b.type = 'button'; b.addEventListener('click', onClick); return b; };
  const externalLink = (label, url) => { const a = make('a', 'text-button', label); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
  $$('[data-icon]').forEach(el => { el.innerHTML = window.GS_ICONS[el.dataset.icon] || ''; el.setAttribute('aria-hidden','true'); });

  // Header, navigation and scroll reveals.
  const menu = $('.menu-toggle'), nav = $('#nav-links'), header = $('#site-header');
  function closeMenu(){ nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); }
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
  $$('a',nav).forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
  const sections = $$('main > section'), navLinks = $$('a',nav);
  function updateNav(){ header.classList.toggle('scrolled', scrollY > 20);const marker = scrollY + header.offsetHeight + Math.min(160,innerHeight*.22);let active=sections[0];for(const section of sections){if(section.offsetTop<=marker)active=section}navLinks.forEach(a=>{const yes=a.hash==='#'+active.id;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}) }
  addEventListener('scroll',updateNav,{passive:true});addEventListener('resize',updateNav);updateNav();
  const reveal = new IntersectionObserver(entries => entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.08});
  $$('.reveal').forEach(el=>reveal.observe(el));
  const cv = $('#cv-link'); if(data.cv){cv.href=data.cv;cv.download='';cv.removeAttribute('aria-disabled')}else cv.addEventListener('click',e=>{e.preventDefault();$('#cv-status').textContent='CV will be available once it is added.'});
  $('#year').textContent = new Date().getFullYear();
  // Use the same profile destinations on the homepage and contact section.
  for (const c of data.contacts.filter(c => ['github','linkedin'].includes(c.icon) && c.url)) {
    const link = externalLink('', c.url);
    link.className = 'hero-social-link';
    link.setAttribute('aria-label', 'Visit my ' + c.name + ' profile (opens in a new tab)');
    link.title = c.name;
    link.append(icon(c.icon));
    $('#hero-socials').append(link);
  }


  // About and skill cards are editable via data.js.
  data.interests.forEach(item=>{const card=make('article','interest glass');card.append(icon(item.icon),make('h3','',item.title),make('p','',item.description));$('#interests').append(card)});
  data.skills.slice(0,6).forEach((item,i)=>{const card=make('button','skill-card');card.type='button';card.style.setProperty('--i',i);card.setAttribute('aria-pressed','false');card.append(icon(item.icon));const content=make('div');content.append(make('h3','',item.title),make('p','',item.technologies.join(' · ')));if(item.logos)content.append(image(item.logos,'','tech-logos'));card.append(content);$('#skill-'+(i<3?'left':'right')).append(card);const path=$(`[data-path="${i}"]`);card.addEventListener('pointerenter',()=>path?.classList.add('active'));card.addEventListener('pointerleave',()=>{if(card.getAttribute('aria-pressed')!=='true')path?.classList.remove('active')});card.addEventListener('click',()=>{$$('.skill-card').forEach(c=>c.setAttribute('aria-pressed',String(c===card)));$$('[data-path]').forEach(p=>p.classList.toggle('active',p===path))})});
  const neuralStage=$('#neural-stage');const brainCanvas=$('.brain-particles');
  function brainAssembly(){neuralStage.classList.add('activating');setTimeout(()=>neuralStage.classList.remove('activating'),2700);if(motion.matches)return; const ctx=brainCanvas.getContext('2d'),r=brainCanvas.getBoundingClientRect();if(!r.width)return;const d=Math.min(devicePixelRatio||1,2);brainCanvas.width=r.width*d;brainCanvas.height=r.height*d;ctx.scale(d,d);const points=Array.from({length:115},(_,i)=>{const a=i*2.39996,radius=.17+((i*37)%100)/100*.2;return {x:Math.cos(a)*r.width*radius,y:Math.sin(a)*r.height*radius,sx:(Math.random()-.5)*r.width*1.5,sy:(Math.random()-.5)*r.height*1.5}});const start=performance.now();function frame(now){const t=Math.min(1,(now-start)/1500),ease=1-(1-t)**3;ctx.clearRect(0,0,r.width,r.height);ctx.fillStyle='#8fffff';ctx.shadowColor='#00d9f5';ctx.shadowBlur=6;ctx.globalAlpha=1-t*.75;points.forEach(p=>{ctx.beginPath();ctx.arc(r.width/2+p.sx*(1-ease)+p.x*ease,r.height*.43+p.sy*(1-ease)+p.y*ease,1.3,0,Math.PI*2);ctx.fill()});if(t<1)requestAnimationFrame(frame);else ctx.clearRect(0,0,r.width,r.height)}requestAnimationFrame(frame)}
  const stageObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){brainAssembly();stageObserver.disconnect()}},{threshold:.12});stageObserver.observe(neuralStage);

  // Reusable accessible detail dialog for projects and certificates.
  const dialog=$('#detail-dialog'), dialogBody=$('#dialog-body');
  function showDialog(title,content){$('#dialog-title').textContent=title;dialogBody.replaceChildren(...content);dialog.showModal()}
  $('#dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

  // Holographic project gallery: category filters, card tilting, actual project URLs when supplied.
  const projectGrid=$('#project-grid'), filters=$('#project-filters');
  const categories=['All Projects',...new Set(data.projects.map(p=>p.category))];
  let filter='All Projects', hasEntered=false;
  function tilt(card){card.addEventListener('pointermove',e=>{if(motion.matches||e.pointerType==='touch'||card.classList.contains('enter'))return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--rx',`${(.5-y)*11}deg`);card.style.setProperty('--ry',`${(x-.5)*11}deg`);card.style.setProperty('--mx',`${x*100}%`);card.style.setProperty('--my',`${y*100}%`)});card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')})}
  function projectDetails(p){
    const items=[];
    if(p.image) {
      items.push(image(p.image,p.imageAlt||p.title+' screenshot'));
      if(p.imageSource){const source=externalLink('Concept artwork source',p.imageSource);source.className='project-image-credit';items.push(source)}
      if(p.imageCaption)items.push(make('small','project-image-credit',p.imageCaption));
    }
    items.push(make('p','',p.description));
    if(p.details)items.push(make('h3','','Project overview'),make('p','',p.details));
    if(p.features?.length){const list=make('ul','project-features');p.features.forEach(feature=>list.append(make('li','',feature)));items.push(make('h3','','Key features'),list)}
    if(p.contribution)items.push(make('h3','','My contribution'),make('p','',p.contribution));
    if(p.technologies?.length)items.push(make('h3','','Technologies used'),make('p','',p.technologies.join(' · ')));
    if(p.placeholder)items.push(make('p','','This is a layout placeholder. Actual project content will be added later.'));
    if(p.github)items.push(externalLink('View GitHub repository ↗',p.github));
    if(p.demo)items.push(externalLink('Open live demo ↗',p.demo));
    showDialog(p.title,items)
  }
  function animateProjects(){const visible=$$('.project-card:not([hidden])',projectGrid);visible.forEach((card,i)=>{card.classList.remove('enter');void card.offsetWidth;card.style.setProperty('--delay',`${i*.13}s`);card.classList.add('enter');setTimeout(()=>card.classList.remove('enter'),900+i*130)})}
  data.projects.forEach(p=>{const card=make('article','project-card');card.dataset.category=p.category;const art=make('div','project-art'+(p.image?'':' no-image'));art.append(p.image?image(p.image,p.imageAlt||p.title+' screenshot'):icon(p.icon));const content=make('div','project-content');content.append(make('div','category',p.category),make('h3','',p.title),make('p','',p.description));const tags=make('div','tags');(p.technologies||[]).forEach(t=>tags.append(make('span','',t)));content.append(tags);const links=make('div','project-links');links.append(action('View Project ↗',()=>projectDetails(p)));if(p.github)links.append(externalLink('GitHub ↗',p.github));if(p.demo)links.append(externalLink('Live demo ↗',p.demo));content.append(links);if(p.placeholder)content.append(make('p','placeholder-note','Project placeholder'));card.append(art,content);projectGrid.append(card);tilt(card)});
  categories.forEach(cat=>{const b=action(cat,()=>{filter=cat;$$('.filter',filters).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.project-card',projectGrid).forEach(c=>c.hidden=filter!=='All Projects'&&c.dataset.category!==filter);animateProjects()},'filter');b.setAttribute('aria-pressed',String(cat===filter));filters.append(b)});
  if(!data.projects.length)projectGrid.append(make('p','','Projects will be added soon.'));
  const projectObserver=new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!hasEntered){hasEntered=true;animateProjects();projectObserver.disconnect()}},{threshold:.08});projectObserver.observe(projectGrid);

  // 3D-perspective certificate carousel. Supports real images and PDF files.
  const certs=data.certificates, certStage=$('#hologram-stage'), certCards=$('#certificate-cards'), certDots=$('#cert-dots');let certIndex=certs.length>1?1:0;
  function mockCertificate(){const paper=make('div','mock-certificate');paper.setAttribute('aria-label','Sample certificate artwork');paper.append(make('b','','CERTIFICATE'),make('small','','Sample preview'),make('div','doc-lines'),make('div','seal','✦'));return paper}
  function certificateContent(c){return c.image?image(c.image,c.title,'certificate-image'):mockCertificate()}
  function updateCertificate(){if(!certs.length)return;const n=certs.length,c=certs[certIndex];$$('.holo-card',certCards).forEach((el,i)=>{let pos=i-certIndex;if(n>2){if(pos>n/2)pos-=n;if(pos< -n/2)pos+=n}el.dataset.pos=Math.abs(pos)>1?'hidden':String(pos);el.tabIndex=Math.abs(pos)>1?-1:0;el.setAttribute('aria-pressed',String(i===certIndex))});$$('.cert-dot',certDots).forEach((el,i)=>{el.classList.toggle('active',i===certIndex);el.setAttribute('aria-pressed',String(i===certIndex))});$('#cert-name').textContent=c.title;$('#cert-issuer').textContent=c.issuer+(c.placeholder?' · Placeholder':'');const download=$('#cert-download');if(c.file){download.href=c.file;download.removeAttribute('aria-disabled')}else{download.removeAttribute('href');download.setAttribute('aria-disabled','true')}}
  function selectCert(i){if(!certs.length)return;certIndex=(i+certs.length)%certs.length;updateCertificate()}
  certs.forEach((c,i)=>{const card=action('',()=>selectCert(i),'holo-card');card.append(certificateContent(c),make('strong','',c.title));card.setAttribute('aria-label',c.title);certCards.append(card);const dot=action('',()=>selectCert(i),'cert-dot');dot.setAttribute('aria-label','Show '+c.title);certDots.append(dot)});
  $('#cert-prev').addEventListener('click',()=>selectCert(certIndex-1));$('#cert-next').addEventListener('click',()=>selectCert(certIndex+1));$('#cert-view').addEventListener('click',()=>{const c=certs[certIndex];if(!c)return;const content=[];if(c.image)content.push(image(c.image,c.title));else if(c.file&&/\.pdf(?:$|\?)/i.test(c.file)){const frame=make('iframe');frame.src=c.file;frame.title=c.title;content.push(frame)}else content.push(mockCertificate());content.push(make('p','',c.issuer+(c.placeholder?' — sample only; original will be added later.':'')));showDialog(c.title,content)});
  let dragX=null;certStage.addEventListener('pointerdown',e=>dragX=e.clientX);certStage.addEventListener('pointerup',e=>{if(dragX!==null&&Math.abs(e.clientX-dragX)>45)selectCert(certIndex+(e.clientX<dragX?1:-1));dragX=null});certStage.addEventListener('pointercancel',()=>dragX=null);certStage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();selectCert(certIndex-1)}else if(e.key==='ArrowRight'){e.preventDefault();selectCert(certIndex+1)}});
  if(certs.length){updateCertificate();const io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){certStage.classList.add('activate');setTimeout(()=>certStage.classList.remove('activate'),1400);io.disconnect()}},{threshold:.12});io.observe(certStage)}else{$('#cert-name').textContent='Certificates will be added soon.';$('#cert-view').disabled=true;$('#cert-prev').disabled=true;$('#cert-next').disabled=true}

  // Canvas helper: redraw at display resolution; pause animations outside the viewport.
  function animatedCanvas(canvas,draw){const ctx=canvas.getContext('2d');let w=0,h=0,visible=false,frame=0;function size(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw(ctx,w,h,performance.now(),true)}function loop(t){draw(ctx,w,h,t,false);frame=visible&&!motion.matches?requestAnimationFrame(loop):0}function start(){if(!frame&&visible&&!motion.matches)frame=requestAnimationFrame(loop)}new ResizeObserver(size).observe(canvas);new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else if(frame){cancelAnimationFrame(frame);frame=0}},{threshold:.05}).observe(canvas);motion.addEventListener('change',()=>{if(motion.matches){cancelAnimationFrame(frame);frame=0;draw(ctx,w,h,performance.now(),true)}else start()});size();return()=>draw(ctx,w,h,performance.now(),true)}
  const heroParticles=Array.from({length:56},(_,i)=>({x:.70+Math.random()*.30,y:Math.random(),s:Math.random()*2.5+.7,phase:Math.random()*6.28,speed:.07+Math.random()*.12}));
  animatedCanvas($('.hero-particles'),(ctx,w,h,t,still)=>{ctx.clearRect(0,0,w,h);if(still||w<701)return;const s=t/1000;heroParticles.forEach(p=>{const x=(p.x+(s*p.speed*.01))%1;if(x<.69)return;const y=p.y*h+Math.sin(s*.7+p.phase)*12;ctx.fillStyle=`rgba(45,218,255,${.15+.35*(.5+.5*Math.sin(s+p.phase))})`;ctx.fillRect(x*w,y,p.s,p.s)})});

  // Rotating neural communication sphere with animated contact pathways.
  let channel=-1,contactEntered=false,contactStart=performance.now();const contactGrid=$('#contact-cards');
  data.contacts.forEach((c,i)=>{let el;if(c.url){el=make('a','contact-card');el.href=c.url;if(!c.url.startsWith('mailto:')){el.target='_blank';el.rel='noopener noreferrer'}}else{el=make('button','contact-card');el.type='button';el.addEventListener('click',()=>$('#contact-status').textContent=c.name+' link will be added soon.')}el.style.setProperty('--delay',`${i*.14}s`);el.append(icon(c.icon),make('strong','',c.name),make('small','',c.description),make('b','','Connect ↗'));el.addEventListener('pointerenter',()=>{channel=i;staticPortal()});el.addEventListener('pointerleave',()=>{channel=-1;staticPortal()});el.addEventListener('focus',()=>{channel=i;staticPortal()});el.addEventListener('blur',()=>{channel=-1;staticPortal()});contactGrid.append(el)});
  const points=[],edges=[];const n=160;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.39996323,r=Math.sqrt(1-y*y);points.push([r*Math.cos(a),y,r*Math.sin(a)])}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=points[i],b=points[j];if(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])<.33)edges.push([i,j])}
  const portal=$('#portal-canvas');
  const staticPortal=animatedCanvas(portal,(ctx,w,h,now,still)=>{if(!w||!h)return;ctx.clearRect(0,0,w,h);const t=still?.5:now/1000,elapsed=still?2000:now-contactStart,ease=1-(1-Math.max(0,Math.min(1,elapsed/1000)))**3,cx=w/2,cy=h*.38,R=Math.min(w*.19,h*.31),angle=t*.32;const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,R*1.85);glow.addColorStop(0,'#29ddff36');glow.addColorStop(.5,'#09a8de24');glow.addColorStop(1,'#00a0e600');ctx.fillStyle=glow;ctx.fillRect(cx-R*2,cy-R*2,R*4,R*4);ctx.globalAlpha=ease;for(let k=0;k<3;k++){ctx.save();ctx.translate(cx,cy);ctx.rotate(k*1.04+t*.1);ctx.strokeStyle='#2fd9fc65';ctx.beginPath();ctx.ellipse(0,0,R*1.3,R*.44,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#b1faff';ctx.shadowColor='#24dbff';ctx.shadowBlur=9;ctx.beginPath();ctx.arc(Math.cos(t*.8+k*2)*R*1.3,Math.sin(t*.8+k*2)*R*.44,2.7,0,Math.PI*2);ctx.fill();ctx.restore()}ctx.globalAlpha=1;const v=points.map((p,i)=>{const c=Math.cos(angle),s=Math.sin(angle),x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,y=p[1]*.94-z*.18,k=1+z*.11,scatter=(1-ease)*(1.6+((i*19)%11)/12);return[cx+x*R*k*(1+scatter),cy+y*R*k*(1+scatter),z]});ctx.lineWidth=.7;edges.forEach(([i,j])=>{const a=v[i],b=v[j];ctx.strokeStyle=`rgba(38,213,247,${(.10+.28*Math.max(0,(a[2]+b[2])/2))*ease})`;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()});v.slice().sort((a,b)=>a[2]-b[2]).forEach(p=>{ctx.fillStyle=`rgba(110,239,255,${(.35+.55*(p[2]+1)/2)*ease})`;ctx.shadowColor='#22dbff';ctx.shadowBlur=p[2]>.4?6:0;ctx.beginPath();ctx.arc(p[0],p[1],1.4+Math.max(0,p[2]),0,Math.PI*2);ctx.fill()});ctx.shadowBlur=0;const max=Math.max(0,Math.min(1,(elapsed-650)/700)),cards=$$('.contact-card',contactGrid),base=portal.getBoundingClientRect();cards.forEach((card,i)=>{const r=card.getBoundingClientRect(),ex=r.left+r.width/2-base.left,sx=cx+(i-(cards.length-1)/2)*R*.50,sy=cy+R*.77,ey=h-1;const point=u=>{const a=1-u,c1=sy+(ey-sy)*.58,c2=sy+(ey-sy)*.34;return[a*a*a*sx+3*a*a*u*sx+3*a*u*u*ex+u*u*u*ex,a*a*a*sy+3*a*a*u*c1+3*a*u*u*c2+u*u*u*ey]};ctx.beginPath();for(let j=0;j<=32;j++){const p=point(max*j/32);j?ctx.lineTo(...p):ctx.moveTo(...p)}ctx.strokeStyle=i===channel?'#56efff':'#24afd355';ctx.lineWidth=i===channel?2.7:1.1;ctx.shadowColor='#1adfff';ctx.shadowBlur=i===channel?10:0;ctx.stroke();ctx.shadowBlur=0;if(max===1){for(let j=0;j<(i===channel?3:1);j++){const p=point(still?.66:(t*(i===channel?.85:.35)+j/3+i*.27)%1);ctx.fillStyle='#b5ffff';ctx.shadowColor='#00e5ff';ctx.shadowBlur=7;ctx.beginPath();ctx.arc(...p,i===channel?3:2,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}}})});
  new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!contactEntered){contactEntered=true;contactStart=performance.now();contactGrid.classList.add('enter')}},{threshold:.1}).observe($('#contact'));
})();
