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
            btns[i].textContext = labels[i] + (dirs[i]=== 1 ? ": CW": ": CCW");

        });
    }
    function updateRpm(){
        const rpm = Number(rpmSlider.value);
        const realThrust = Number (rpm * rpm);
        const rpmVal.textContent = rpm.toFixed(1)
        const linearBar.style.width = Math.round(rpm*36) + "px"
        const realBar.style.width = Math.round(realThrust * 36) + "px"
        const rpmStatus.textContent 

    }
    rpmSlider.addEventListener("input", updateRpm);
    updateRpm();

    function loop(){
        const netTorque = dirs[0] + dirs[1] + dirs[2] + dirs[3];
        angle +=netTorque * 0.05;

        if (Maths.abs(netTorque === 0)){
            torqueVerdict.textContent = "Balanced Torque cancels out";
        }
        else {
            torqueVerdict.textContent = "Spinning out of control! Net torque: " + netTorque;
        }
        requestAnimationFrame(loop);
    
    }
    loop();
})();