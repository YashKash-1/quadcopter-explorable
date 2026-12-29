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
const piVerdict = document.getElementById("pidVerdict");

const TARGET_Y = 120;
let y = 120;
let vy = 0;
let integral = 0;
let prevError = 0;
let windFrames = 0;
const history = [];

windBtn.addEventListener("click", () => {
    vy +=6;
    windFrames = 0;
});
function loop() {
    const kp = Number(kpSlider.value);
    const ki = Number(kiSlider.value);
    const kd = Number(kdSlider.value);
    kpVal.textContent = kp;
    kiVal.textContent = ki;
    kdVal.textContent = kd;

PID math : const error = TARGET_Y -y;
integral = Math.max(-80, Math.min(80, intrgral + error * 0.05));
const derivation = error - prevError; 
prevError = error;
const output = kp * error * 0.04 + ki* integral * 0.05 +kd *derivation *0.15;


    requestAnimationFrame(loop);
}
loop();
})();