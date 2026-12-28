(() => {
    const canvas = document.getElementById("hoverCanvas");
    const ctx = canvas.getContext("2d");

const throttleSlider = document.getElementById("throttleSlider");
const massSlider = document.getElementById("massSlider");
const throttleVal = document.getElementById("throttleVal");
const massVal = document.getElementById("massVal");
const thrustBar = document.getElementById("thrustBar");
const weightBar = document.getElementById("weightBar");
const verdictEl = document.getElementById("verdict");
const hoverStatus = document.getElementById("hoverStatus");

const drone = {y: 150, vy: 0};
const MAX_THRUST_N = 12;
let propSpin = 0;

function updateLabels()
{
    throttleVal.textContent = throttleSlider.value;
    massVal.textContent = massSlider.value;
}
throttleSlider.addEventListener("input",updateLabels);
massSlider.addEventListener("input",updateLabels);

function drawArrow(x, y, length, color, pointingUp){
    const dir = pointingUp ? -1 : 1;
    const endY = y + dir * length;
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x, endY);
    ctx.stroke();
}
function loop(){
    const throttle = Number(throttleSlider.value);
    const massKg = Number(massSlider.value) / 1000;

    const weight = massKg * 9.81;
    const thrust = (throttle/100)*MAX_THRUST_N;
    const netForce = thrust - weight;
    const accel = netForce / massKg;

    drone.vy=(drone.vy - accel * 0.06) *0.92;
    drone.y +=drone.vy;

    if(drone.y < 40) { drone.y = 40; drone.vy = 0;}
    if(drone.y >265) {drone.y = 265; drone.vy = 0;}

    thrustBar.style.width = Math.round(thrust * 24) + "px";
    weightBar.style.width = Math.round(weight * 24) + "px";

    if (Math.abs(netForce) < 0.25) {
        verdictEl.textContent = "Balanced! The drone is hovering!";
    }
    else if(netForce >0){
        verdictEl.textContent = "Thrust > Weight - Climbing!";
    }
    else{
        verdictEl.textContent = "Weight > Thrust - Falling!";
    }

    hoverStatus.textContent = "Thrust: " + thrust.toFixed(2) + "N | Weight: " + weight.toFixed(2) + "N | Max TWR: " +(MAX_THRUST_N / weight).toFixed(2) + ":1";

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#94a3b8";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(0, 150);
    ctx.lineTo(700, 150);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#a7f3d0";
    ctx.fillRect(0, 280, 700, 20);

    drawArrow(320, drone.y, thrust * 7, "#10b981", true);
    drawArrow(380, drone.y, weight * 7, "#f43f5e", false);

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(320, drone.y -8, 60, 16);

    propSpin +=0.1 + (throttle / 100) *0.6;
    const bladeW = Math.abs(Math.cos(propSpin)) * 28;
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(320 - bladeW / 2, drone.y - 16, bladeW, 5);

    ctx.fillRect(380 - bladeW / 2, drone.y - 16, bladeW, 5);
    requestAnimationFrame(loop);
}
updateLabels();
loop();
})();

(()=>{
    const canvas = document.getElementById("torqueCanvas");
    const ctx = canvas.getContext("2d");
    const btns =[
        document.getElementById("m0"),
        document.getElementById("m1"),
        document.getElementById("m2"),
        document.getElementById("m3")
    ];
    const labels = ["FL", "FR", "RL", "RR"];
    const torqueVerdict = document.getElementById("torqueVerdict");
    const rpmSlider = document.getElementById("rpmSlider");
    const rpmVal = document.getElementById("rpmVal");
    const linearBar = document.getElementById("linearBar");
    const realBar = document.getElementById("realBar");
    const rpmStatus = document.getElementById("rpmStatus");

    const dirs = [1, 1, 1, 1];
    let angle = 0;

    for(let i = 0; i<4; i++){
        btns[i].addEventListener("click", () =>{
            dirs[i] = -dirs[i];
            btns[i].textContent = labels[i] + (dirs[i])===1 ? ": CW": ": CCW";)

        });
    }
    updateRpm{} (
})();