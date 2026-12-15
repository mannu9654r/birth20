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
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

let width, height;
let columns;
let drops = [];

const letters = "HAPPYBIRTHDAYILOVEYOU0123456789";

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    columns = Math.floor(width / 12);

    drops = Array(columns).fill(1).map(() =>
        Math.random() * -100
    );
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function drawMatrix() {

    ctx.fillStyle = "rgba(5, 1, 5, 0.12)";
    ctx.fillRect(0, 0, width, height);

    ctx.font = "bold 11px monospace";

    for (let i = 0; i < drops.length; i++) {

        const letter = letters[
            Math.floor(Math.random() * letters.length)
        ];

        const x = i * 12;
        const y = drops[i] * 13;

        ctx.fillStyle = Math.random() > 0.5
            ? "#ff69a9"
            : "#ff1493";

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#ff1493";

        ctx.fillText(letter, x, y);

        ctx.shadowBlur = 0;

        if (y > height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }

    requestAnimationFrame(drawMatrix);
}

drawMatrix();


// Birthday Countdown

const countdown = document.getElementById("countdown");
const birthday = document.getElementById("birthday");
const subtitle = document.getElementById("subtitle");
const replay = document.getElementById("replay");

let timer;

function startCountdown() {

    clearInterval(timer);

    let number = 3;

    countdown.style.display = "block";
    birthday.classList.remove("show");
    subtitle.classList.remove("show");

    countdown.textContent = number;

    timer = setInterval(() => {

        number--;

        if (number > 0) {

            countdown.textContent = number;

        } else {

            clearInterval(timer);

            countdown.style.display = "none";

            birthday.classList.add("show");
            subtitle.classList.add("show");

        }

    }, 1000);
}

replay.addEventListener("click", startCountdown);

startCountdown();
