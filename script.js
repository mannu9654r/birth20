const canvas=document.getElementById("matrix"),ctx=canvas.getContext("2d");
const countdownEl=document.getElementById("countdown"),birthdayEl=document.getElementById("birthday"),subtitleEl=document.getElementById("subtitle");
const symbols="HAPPYBIRTHDAY0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ♥",fontSize=15;
let drops=[],columns=0,countdownTimer;
function resizeCanvas(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);columns=Math.ceil(innerWidth/fontSize);drops=Array.from({length:columns},()=>Math.random()*-80)}
addEventListener("resize",resizeCanvas);resizeCanvas();
function drawMatrix(){ctx.fillStyle="rgba(8,6,13,.12)";ctx.fillRect(0,0,innerWidth,innerHeight);ctx.font=`bold ${fontSize}px monospace`;
for(let i=0;i<drops.length;i++){const ch=symbols[Math.floor(Math.random()*symbols.length)],y=drops[i]*fontSize;ctx.fillStyle=Math.random()>.88?"#ffd0e8":Math.random()>.45?"#ff4b9e":"#a91660";ctx.fillText(ch,i*fontSize,y);if(y>innerHeight&&Math.random()>.975)drops[i]=Math.random()*-30;drops[i]+=.55+Math.random()*.65}requestAnimationFrame(drawMatrix)}
drawMatrix();
function startCountdown(){clearInterval(countdownTimer);birthdayEl.style.display="none";subtitleEl.style.display="none";countdownEl.style.display="block";let n=3;
function show(){countdownEl.textContent=n;countdownEl.style.animation="none";void countdownEl.offsetWidth;countdownEl.style.animation="pop .85s ease both"}
show();countdownTimer=setInterval(()=>{n--;if(n>0)show();else{clearInterval(countdownTimer);countdownEl.style.display="none";birthdayEl.style.display="block";subtitleEl.style.display="block"}},1000)}
document.getElementById("replay").addEventListener("click",startCountdown);startCountdown();