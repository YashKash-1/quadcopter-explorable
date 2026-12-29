(() => {
const canvas = document.getElementById("pidCanvas");
const ctx = canvas.getContext("2d");

const kpSlider = document.getElementById("kpSlider");
const kiSlider = document.getElementById("kiSlider");
const kdSlider = document.getElementById("kdSlider");

const kpVal = document.getElementById("kpVal");
const kiVal = document.getElementById("kiVal");
const kdVal = document.getElementById("kdVal");

const windBtn = document.getElementById("windBtn");
const pidVerdict = document.getElementById("pidVerdict");

const TARGET_Y = 120;
let y = 120;
let vy = 0;
let integral = 0;
let prevError = 0;
let windFrames = 0;
const history = [];

windBtn.addEventListener("click", () => {
    vy +=6;
    windFrames = 70;
});
function loop() {
    const kp = Number(kpSlider.value);
    const ki = Number(kiSlider.value);
    const kd = Number(kdSlider.value);
    kpVal.textContent = kp;
    kiVal.textContent = ki;
    kdVal.textContent = kd;

const error = TARGET_Y -y;
integral = Math.max(-80, Math.min(80, integral + error * 0.05));
const derivation = error - prevError; 
prevError = error;
const output = kp * error * 0.04 + ki* integral * 0.05 +kd *derivation *0.15;
const wind = windFrames > 0 ? 0.35 : 0;
if (windFrames > 0) windFrames--;

vy = (vy + output + wind)* 0.94;
y+= vy;
if(y<25) {y=25; vy=0;}
if(y>215) {y=215; vy=0;}

history.push(y);
if(history.length > 220) history.shift();

ctx.clearRect(0, 0, canvas.width, canvas.height);

ctx.strokeStyle = "#94a3b8";
ctx.lineWidth = 2;
ctx.setLineDash([6, 6]);
ctx.beginPath();
ctx.moveTo(0, TARGET_Y);
ctx.lineTo(700, TARGET_Y);
ctx.stroke();
ctx.setLineDash([]);

ctx.strokeStyle = "#ec4899";
ctx.lineWidth = 3;
ctx.beginPath();
for(let i=0; i< history.length; i++){
    const gx =40 +i *2.3;
    if (i==0) ctx.moveTo(gx, history[i]);
    else ctx.lineTo(gx, history[i]);
}
ctx.stroke();

ctx.fillStyle = "#38bdf8"
ctx.fillRect(545, y-8, 56, 16);

if(Math.abs(error)<8&& Math.abs(vy) <0.5){
    pidVerdict.textContent = "Stable! PID Locked onto target!";
}
else{
    pidVerdict.textContent ="Recovering / Oscillating - tune Kp, Ki,Kd!";
}
    requestAnimationFrame(loop);
}
loop();
})();