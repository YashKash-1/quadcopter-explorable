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
            btns[i].textContent = labels[i] + (dirs[i]=== 1 ? ": CW": ": CCW");

        });
    }
    function updateRpm(){
        const rpm = Number(rpmSlider.value);
        const realThrust = Number (rpm * rpm);
        rpmVal.textContent = rpm.toFixed(1);
        linearBar.style.width = Math.round(rpm*36) + "px";
        realBar.style.width = Math.round(realThrust * 36) + "px";
        rpmStatus.textContent = "Linear guess: "+ rpm.toFixed(1) + "x | Real thrust (RPM²): " + realThrust.toFixed(1) + "x";

    }
    rpmSlider.addEventListener("input", updateRpm);
    updateRpm();

    function loop(){
        const netTorque = dirs[0] + dirs[1] + dirs[2] + dirs[3];
        angle +=netTorque * 0.05;

        if (netTorque === 0){
            torqueVerdict.textContent = "Balanced Torque cancels out";
        }
        else {
            torqueVerdict.textContent = "Spinning out of control! Net torque: " + netTorque;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(180, 110);
        ctx.rotate(angle);

        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(-55, -55);
        ctx.moveTo(-55, 55);
        ctx.lineTo(55, 55);
        ctx.lineTo(55, -55);
        ctx.stroke();

        const pos = [[-55, -55], [55, -55], [-55, 55], [55, 55]];
        for(let i = 0; i<4 ; i++){
            ctx.beginPath();
            ctx.arc(pos[i][0], pos[i][1], 18, 0, Math.PI * 2);
            ctx.fillStyle = dirs[i] ===1 ? "#10b981" : "#f43f5e"
            ctx.fill();
        }
        ctx.restore();
        requestAnimationFrame(loop);
    
    }
    loop();
})();