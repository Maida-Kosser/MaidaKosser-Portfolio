// A soft, speed-sensitive brush that fades back to the page background.
(() => {
  if(!motion || !matchMedia('(any-pointer:fine)').matches) return;
  const canvas=$('#silk'), ctx=canvas.getContext('2d');
  if(!ctx)return;
  const glow=document.createElement('div');
  glow.id='glow';
  glow.setAttribute('aria-hidden','true');
  canvas.before(glow);
  const hide=()=>glow.style.opacity='0';
  document.documentElement.addEventListener('pointerleave',hide);
  addEventListener('blur',hide);
  const points=[];
  let frame=0, lastX, lastY;
  function resize(){
    canvas.width=Math.ceil(innerWidth/2);
    canvas.height=Math.ceil(innerHeight/2);
  }
  resize();
  addEventListener('resize',resize);
  function paint(now){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    while(points.length && now-points[0].time>860)points.shift();
    for(const p of points){
      const age=Math.max(0,(now-p.time)/860);
      const radius=(48+p.speed)*(1+age);
      const x=p.x+Math.sin(age*4)*6,y=p.y-age*24;
      const color=ctx.createRadialGradient(x,y,0,x,y,radius);
      color.addColorStop(0,'hsla('+p.hue+',92%,64%,'+(.14*(1-age)**2)+')');
      color.addColorStop(1,'hsla('+p.hue+',85%,66%,0)');
      ctx.fillStyle=color;
      ctx.fillRect(x-radius,y-radius,2*radius,2*radius);
    }
    frame=points.length?requestAnimationFrame(paint):0;
  }
  addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    glow.style.transform='translate3d('+(e.clientX-270)+'px,'+(e.clientY-270)+'px,0)';
    glow.style.opacity='1';
    const x=e.clientX/2,y=e.clientY/2;
    const speed=Math.hypot(x-(lastX??x),y-(lastY??y));
    if(points.length && speed<3)return;
    lastX=x;lastY=y;
    const time=performance.now();
    points.push({x,y,time,hue:315+55*Math.sin(time/560+x/165),speed:Math.min(42,speed)});
    if(points.length>22)points.shift();
    if(!frame)frame=requestAnimationFrame(paint);
  },{passive:true});
})();
