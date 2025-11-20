// ceriabet snow + fireworks
!function(){
  document.body.insertAdjacentHTML("beforeend",
    '<div class=scene><div class=snow-layer id=snow-layer></div><canvas id=fireworks></canvas></div>'+
    '<style>body,html{margin:0;padding:0;height:100%}.scene{position:fixed;inset:0;pointer-events:none;z-index:9990;overflow:hidden}.snow-layer{position:absolute;inset:0;pointer-events:none;z-index:2}.snowflake{position:absolute;top:110vh;color:#fff;font-size:10px;opacity:.9;pointer-events:none;user-select:none;text-shadow:0 0 6px rgba(255,255,255,.9);animation-name:snowDrift;animation-timing-function:linear;animation-iteration-count:infinite}@keyframes snowDrift{0%{transform:translate3d(-12vw,0,0);opacity:0}15%{opacity:1}50%{transform:translate3d(8vw,-60vh,0);opacity:1}100%{transform:translate3d(24vw,-140vh,0);opacity:0}}#fireworks{position:absolute;inset:0;z-index:3;pointer-events:none;display:block;background:0 0}</style>'
  );

  const t=document.getElementById("snow-layer");
  function n(){
    const n=document.createElement("span");
    n.className="snowflake",
    n.textContent="❄",
    n.style.left=100*Math.random()+"vw";
    const a=6+8*Math.random();
    n.style.fontSize=a+"px";
    const o=22+25*Math.random(),e=15*Math.random();
    n.style.animationDuration=o+"s",
    n.style.animationDelay=e+"s",
    n.style.opacity=(.45+.55*Math.random()).toString(),
    t.appendChild(n)
  }
  for(let t=0;t<8;t++)n();

  const a=document.getElementById("fireworks");
  if(!a)return;
  const o=a.getContext("2d");
  let e,i,l=[];
  function r(){e=a.width=window.innerWidth,i=a.height=window.innerHeight}
  r(),window.addEventListener("resize",r);

  (function t(){
    o.clearRect(0,0,e,i),
    o.globalCompositeOperation="lighter",
    l=l.filter((t=>t.life>0&&t.alpha>.02)),
    l.forEach((t=>{
      t.life-=1.3,
      t.vx*=.98,
      t.vy*=.98,
      t.vy+=.02,
      t.x+=t.vx,
      t.y+=t.vy,
      t.alpha-=.015,
      o.beginPath(),
      o.arc(t.x,t.y,2,0,2*Math.PI),
      o.fillStyle=`rgba(${t.color}, ${t.alpha})`,
      o.fill()
    })),
    requestAnimationFrame(t)
  })();

  (function t(){
    (function(){
      const t=e*(.15+.7*Math.random()),
            n=i*(.15+.35*Math.random()),
            a=35+Math.floor(25*Math.random()),
            o=["255,220,120","255,140,140","160,210,255","150,255,200"],
            r=o[Math.floor(Math.random()*o.length)];
      for(let o=0;o<a;o++){
        const e=2*Math.PI*o/a,i=1.5+2.5*Math.random();
        l.push({x:t,y:n,vx:Math.cos(e)*i,vy:Math.sin(e)*i,life:60+20*Math.random(),alpha:1,color:r})
      }
    })();
    const n=2500+2500*Math.random();
    setTimeout(t,n)
  })();
}();
