document.body.insertAdjacentHTML("beforeend",
'<div class=scene><div class=snow-layer id=snow-layer></div><canvas id=fireworks></canvas></div><style>body,html{margin:0;padding:0;height:100%}.scene{position:fixed;inset:0;pointer-events:none;z-index:9990;overflow:hidden}.snow-layer{position:absolute;inset:0;pointer-events:none;z-index:2}.snowflake{position:absolute;top:110vh;color:#fff;font-size:10px;opacity:.9;pointer-events:none;user-select:none;text-shadow:0 0 6px rgba(255,255,255,.9);animation-name:snowDrift;animation-timing-function:linear;animation-iteration-count:infinite}@keyframes snowDrift{0%{transform:translate3d(-12vw,0,0);opacity:0}15%{opacity:1}50%{transform:translate3d(8vw,-60vh,0);opacity:1}100%{transform:translate3d(24vw,-140vh,0);opacity:0}}#fireworks{position:absolute;inset:0;z-index:3;pointer-events:none;display:block;background:0 0}</style>'
);

!function(){
var e=document.getElementById("snow-layer");
function t(){var t=document.createElement("span");t.className="snowflake",t.textContent="❄",t.style.left=100*Math.random()+"vw";var n=6+8*Math.random();t.style.fontSize=n+"px";var a=22+25*Math.random(),o=15*Math.random();t.style.animationDuration=a+"s",t.style.animationDelay=o+"s",t.style.opacity=(.45+.55*Math.random()).toString(),e.appendChild(t)}
for(var n=0;n<8;n++)t();

var a=document.getElementById("fireworks");if(!a)return;
var o=a.getContext("2d"),i=[],r=0,s=0;

function l(){r=a.width=window.innerWidth,s=a.height=window.innerHeight}
l(),window.addEventListener("resize",l);

(function e(){o.clearRect(0,0,r,s),o.globalCompositeOperation="lighter",i=i.filter(function(e){return e.life>0&&e.alpha>.02}),i.forEach(function(e){e.life-=1.3,e.vx*=.98,e.vy*=.98,e.vy+=.02,e.x+=e.vx,e.y+=e.vy,e.alpha-=.015,o.beginPath(),o.arc(e.x,e.y,2,0,2*Math.PI),o.fillStyle="rgba("+e.color+","+e.alpha+")",o.fill()}),requestAnimationFrame(e)})();

(function e(){
!function(){
var e=r*(.15+.7*Math.random()),t=s*(.15+.35*Math.random()),n=35+Math.floor(25*Math.random()),
a=["255,220,120","255,140,140","160,210,255","150,255,200"],
o=a[Math.floor(Math.random()*a.length)];
for(var l=0;l<n;l++){
var f=2*Math.PI*l/n,u=1.5+2.5*Math.random();
i.push({x:e,y:t,vx:Math.cos(f)*u,vy:Math.sin(f)*u,life:60+20*Math.random(),alpha:1,color:o})
}}
();
setTimeout(e,2500+2500*Math.random())
})();
}();
