/* Shared project detail page scripts */
(function(){
  const c=document.getElementById('particles'),x=c.getContext('2d');
  let W,H,P=[];
  function r(){W=c.width=innerWidth;H=c.height=innerHeight}
  window.addEventListener('resize',r);r();
  class Pt{
    constructor(){this.reset(true)}
    reset(rnd){this.x=Math.random()*W;this.y=rnd?Math.random()*H:H+5;this.r=Math.random()*1.4+.4;this.vx=(Math.random()-.5)*.3;this.vy=-(Math.random()*.5+.1);this.a=Math.random()*.5+.1;this.da=(Math.random()*.003+.001)*(Math.random()<.5?1:-1);this.col=['#7c6fff','#00e5ff','#ff4d8d','#00ffb3'][Math.floor(Math.random()*4)]}
    update(){this.x+=this.vx;this.y+=this.vy;this.a+=this.da;if(this.a>.65||this.a<.05)this.da*=-1;if(this.y<-10)this.reset(false)}
    draw(){x.beginPath();x.arc(this.x,this.y,this.r,0,Math.PI*2);x.fillStyle=this.col+(Math.round(this.a*255).toString(16).padStart(2,'0'));x.fill()}
  }
  for(let i=0;i<70;i++)P.push(new Pt());
  function draw(){x.clearRect(0,0,W,H);P.forEach(p=>{p.update();p.draw()});requestAnimationFrame(draw)}
  draw();
})();

(function(){
  const el=document.getElementById('cursor');
  let mx=0,my=0,cx=0,cy=0;
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
  function a(){cx+=(mx-cx)*.09;cy+=(my-cy)*.09;el.style.left=cx+'px';el.style.top=cy+'px';requestAnimationFrame(a)}
  a();
})();

(function(){
  const bg=document.getElementById('heroBg');
  if(!bg)return;
  const img=new Image();
  img.onload=()=>bg.classList.add('loaded');
  img.src=bg.style.backgroundImage.replace(/url\(['"]?/,'').replace(/['"]?\)/,'');
})();

(function(){
  const els=document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
  const io=new IntersectionObserver(e=>e.forEach(v=>{if(v.isIntersecting)v.target.classList.add('visible')}),{threshold:.12});
  els.forEach(el=>io.observe(el));
})();
