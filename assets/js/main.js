(function(){
var cv=document.getElementById('sky'),x=cv.getContext('2d'),W,H,S=[],sh=null;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;S=[];for(var i=0;i<Math.floor(W*H/5500);i++)S.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.2,p:Math.random()*6.28,s:Math.random()*.02+.005,h:Math.random()<.3?210:240})}
size();addEventListener('resize',size);
function draw(t){x.clearRect(0,0,W,H);
S.forEach(function(s){x.fillStyle='hsla('+s.h+',70%,85%,'+(.3+.65*Math.abs(Math.sin(s.p+t*s.s*.1)))+')';x.beginPath();x.arc(s.x,s.y,s.r,0,6.28);x.fill()});
if(!sh&&Math.random()<.003)sh={x:Math.random()*W,y:Math.random()*H*.4,l:0};
if(sh){var g=x.createLinearGradient(sh.x,sh.y,sh.x-sh.l,sh.y-sh.l*.4);g.addColorStop(0,'rgba(200,220,255,.8)');g.addColorStop(1,'rgba(200,220,255,0)');x.strokeStyle=g;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(sh.x-sh.l,sh.y-sh.l*.4);x.stroke();sh.x+=14;sh.y+=5.6;sh.l=Math.min(sh.l+4,90);if(sh.x>W+100||sh.y>H)sh=null}
requestAnimationFrame(draw)}
requestAnimationFrame(draw);
})();
