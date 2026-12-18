(() => {
  'use strict';
  const canvas = document.querySelector('#neural-background');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  let w = 0, h = 0, nodes = [], pulses = [], raf = 0, last = 0;
  let pointer = { x: 0, y: 0 }, target = { x: 0, y: 0 }, strength = 0, active = false;

  const portraitImage=document.querySelector('.hero-art img');
  const portraitFrame=document.querySelector('.hero-art');
  const heroParticles=document.querySelector('.hero-particles');
  // A slightly generous contour protects hair, face, shoulders, and the whole suit.
  const portraitContour=[[598,941],[615,859],[649,776],[673,710],[695,683],[800,643],[895,594],[939,560],[954,541],[945,475],[924,459],[891,466],[865,457],[850,431],[850,376],[855,345],[871,332],[849,285],[845,246],[850,206],[874,164],[915,118],[958,85],[998,70],[1044,67],[1086,77],[1130,97],[1171,129],[1200,169],[1213,208],[1211,253],[1198,296],[1223,305],[1235,334],[1234,361],[1221,400],[1210,423],[1191,432],[1197,501],[1227,536],[1283,570],[1382,609],[1507,651],[1546,677],[1578,745],[1613,830],[1648,941]];
  let portraitLayout=null;
  function measurePortrait(){
    if(!portraitImage||!portraitFrame)return;
    const box=portraitImage.getBoundingClientRect(), frame=portraitFrame.getBoundingClientRect();
    const style=getComputedStyle(portraitImage);
    const cover=style.objectFit==='cover';
    const k=(cover?Math.max:Math.min)(box.width/1672,box.height/941);
    if(!k)return;
    const left=box.right-1672*k,top=box.bottom-941*k;
    portraitLayout={points:portraitContour.map(([x,y])=>[left+x*k,top+y*k]),scrollX:window.scrollX,scrollY:window.scrollY,frame:{left:frame.left,right:frame.right,top:frame.top,bottom:frame.bottom}};
    // Prevent the existing hero's separate decorative canvas from drawing on the portrait too.
    if(heroParticles){
      const r=heroParticles.getBoundingClientRect();
      const hole=portraitLayout.points.map(([x,y])=>`${x-r.left}px ${y-r.top}px`);
      if(hole.length){
        const outer=['0px 0px',`${r.width}px 0px`,`${r.width}px ${r.height}px`,`0px ${r.height}px`,'0px 0px'];
        heroParticles.style.clipPath='polygon(evenodd, '+outer.concat(hole,hole[0],'0px 0px').join(',')+')';
      }
    }
  }
  function portraitAtViewport(){
    if(!portraitLayout)return null;
    const dx=portraitLayout.scrollX-window.scrollX,dy=portraitLayout.scrollY-window.scrollY;
    const f=portraitLayout.frame;
    const rect={left:f.left+dx,right:f.right+dx,top:f.top+dy,bottom:f.bottom+dy};
    if(rect.bottom<=0||rect.top>=h||rect.right<=0||rect.left>=w)return null;
    return {rect,points:portraitLayout.points.map(([x,y])=>[x+dx,y+dy])};
  }
  function pointInPortrait(x,y,mask=portraitAtViewport()){
    if(!mask)return false;
    const r=mask.rect;if(x<r.left||x>r.right||y<r.top||y>r.bottom)return false;
    let inside=false,pts=mask.points;
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){
      const [a,b]=pts[i],[c,d]=pts[j];
      if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
    }
    return inside;
  }
  function removePortraitEffects(mask){
    if(!mask)return;
    const r=mask.rect;
    ctx.save();
    ctx.beginPath();ctx.rect(r.left,r.top,r.right-r.left,r.bottom-r.top);ctx.clip();
    ctx.globalCompositeOperation='destination-out';
    ctx.fillStyle='#000';ctx.strokeStyle='#000';ctx.lineWidth=10;ctx.lineJoin='round';ctx.shadowBlur=0;
    ctx.beginPath();mask.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();
    ctx.restore();
  }

  const rand = (a,b) => a + Math.random() * (b-a);
  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    const scale = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.max(1,Math.round(w*scale));
    canvas.height = Math.max(1,Math.round(h*scale));
    ctx.setTransform(scale,0,0,scale,0,0);
    pointer = {x:w/2,y:h/2}; target={...pointer};
    const count = Math.round(Math.min(fine.matches ? 110 : 55, Math.max(30,w*h/10500)));
    const columns = Math.max(1,Math.round(Math.sqrt(count*w/Math.max(h,1))));
    const rows = Math.ceil(count/columns);
    nodes = Array.from({length:count},(_,i)=>{
      const x=(i%columns+rand(.13,.87))*w/columns;
      const y=(Math.floor(i/columns)+rand(.13,.87))*h/rows;
      return {x,y,homeX:x,homeY:y,r:rand(.8,1.7),phase:rand(0,Math.PI*2),speed:rand(.45,1.1),power:0};
    });
    measurePortrait();
    pulses=[]; draw(performance.now(),0);
  }
  function dot(x,y,r,alpha,glow=0) {
    if(alpha<.015)return;
    ctx.fillStyle='rgba(81,227,255,'+Math.min(1,alpha)+')';
    if(glow){ctx.shadowColor='#00d9ff';ctx.shadowBlur=glow;}
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  }
  function line(a,b,alpha,width) {
    if(alpha<.012)return;
    ctx.strokeStyle='rgba(40,213,250,'+Math.min(1,alpha)+')';
    ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
  }
  // A frame timestamp may precede a pointer event's performance.now().
  // Clamp the age so a newly queued pulse never gives canvas.arc a negative radius.
  const pulseRadius = (p,now) => Math.max(0,now-p.time)*.34;
  function wavePower(n,now){
    let max=0;
    for (const p of pulses){
      const radius=pulseRadius(p,now);
      const delta=Math.abs(Math.hypot(n.x-p.x,n.y-p.y)-radius);
      max=Math.max(max,Math.max(0,1-delta/63));
    }
    return max;
  }
  function draw(now,dt){
    if(!w||!h)return;
    const t=now*.001;
    ctx.clearRect(0,0,w,h);
    if(motion.matches){active=false;strength=0;pulses=[];}
    const mask=portraitAtViewport();
    const onPortrait=pointInPortrait(target.x,target.y,mask);
    const factor=Math.min(3,dt/16.67);
    strength+=( (active&&!onPortrait?1:0)-strength)*.075*factor;
    if(onPortrait)strength=0;
    pointer.x+=(target.x-pointer.x)*.15*factor;
    pointer.y+=(target.y-pointer.y)*.15*factor;
    pulses=pulses.filter(p=>pulseRadius(p,now)<Math.hypot(w,h)+95);
    const range=Math.max(100,Math.min(155,Math.sqrt(w*h/Math.max(nodes.length,1))*1.45));
    for(const n of nodes){
      if(!motion.matches){
        let desiredX=n.homeX+Math.sin(t*.40*n.speed+n.phase)*19;
        let desiredY=n.homeY+Math.cos(t*.33*n.speed+n.phase)*15;
        const dx=pointer.x-desiredX,dy=pointer.y-desiredY,d=Math.hypot(dx,dy);
        if(d<180&&d>1){const pull=(1-d/180)*.55*strength;desiredX+=dx*pull;desiredY+=dy*pull;}
        n.x+=(desiredX-n.x)*.07*factor;n.y+=(desiredY-n.y)*.07*factor;
      }
      n.power=wavePower(n,now);
    }
    for(let i=0;i<nodes.length;i++){
      const a=nodes[i];
      for(let j=i+1;j<nodes.length;j++){
        const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d>=range)continue;
        const energy=Math.max(a.power,b.power),near=1-d/range;
        line(a,b,near*.18+energy*near*.68,.75+energy*1.2);
        if(energy>.15){
          const k=(t*1.4+a.phase)%1;
          dot(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,1.5+energy,energy*near*.9,9);
        }
      }
      const d=Math.hypot(a.x-pointer.x,a.y-pointer.y);
      if(d<170&&strength>.025){
        const opacity=(1-d/170)*strength;
        line(a,pointer,opacity*.68,1);
        if(opacity>.1){const k=(t*.7+a.phase)%1;dot(a.x+(pointer.x-a.x)*k,a.y+(pointer.y-a.y)*k,1.6,opacity*.85,6)}
      }
      dot(a.x,a.y,a.r+a.power*1.9,.17+.13*(.5+.5*Math.sin(t+a.phase))+a.power*.73,a.power*12);
    }
    for(const p of pulses){
      const radius=pulseRadius(p,now),alpha=Math.max(0,1-radius/(Math.hypot(w,h)+50));
      ctx.strokeStyle='rgba(22,217,242,'+alpha*.25+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.stroke();
    }
    if(strength>.025)dot(pointer.x,pointer.y,2.3,strength*.8,11);
    removePortraitEffects(mask);
  }
  function loop(now) {
    raf=0;
    if(document.hidden||motion.matches)return;
    // Queue the next frame before drawing; an isolated drawing failure cannot
    // permanently kill the cursor tracking loop.
    raf=requestAnimationFrame(loop);
    if(now-last>=(fine.matches?14:29)){
      const dt=last?Math.min(now-last,50):16.7;last=now;draw(now,dt);
    }
  }
  function start(){
    if(!raf&&!document.hidden&&!motion.matches){last=0;raf=requestAnimationFrame(loop);}
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function insideMain(e){return e.target instanceof Element&&!!e.target.closest('main')&&!document.querySelector('dialog[open]');}
  window.addEventListener('pointermove',e=>{
    if(motion.matches||e.pointerType==='touch'||!insideMain(e)){active=false;return;}
    target={x:e.clientX,y:e.clientY}; active=!pointInPortrait(e.clientX,e.clientY); if(!active)strength=0; start();
  },{passive:true});
  window.addEventListener('pointerout',e=>{if(!e.relatedTarget)active=false;},{passive:true});
  window.addEventListener('blur',()=>{active=false});
  window.addEventListener('pointercancel',()=>{active=false},{passive:true});
  // A passive listener allows ordinary links, buttons and scrolling to work unchanged.
  window.addEventListener('pointerdown',e=>{
    if(motion.matches||!insideMain(e)||e.button!==0)return;
    if(pointInPortrait(e.clientX,e.clientY)){active=false;strength=0;return;}
    const now=performance.now();
    pulses.push({x:e.clientX,y:e.clientY,time:now});
    // Multiple waves can overlap; bound pending effects under a click burst.
    if(pulses.length>12)pulses.splice(0,pulses.length-12);
    start();
    if(e.pointerType!=='touch'){target={x:e.clientX,y:e.clientY};active=true;}
  },{passive:true});
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();active=false;}else start();});
  motion.addEventListener('change',()=>{stop();resize();start();});
  portraitImage?.addEventListener('load',measurePortrait);
  if(portraitFrame&&typeof ResizeObserver!=='undefined')new ResizeObserver(measurePortrait).observe(portraitFrame);
  resize();start();
})();
