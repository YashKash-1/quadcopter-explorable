(() =>{
    const vbatSlider = document.getElementById("vbatSlider");
    const r1Slider = document.getElementById("r1Slider");
    const r2Slider = document.getElementById("r2Slider");

    const vbatVal = document.getElementById("vbatVal");
    const r1Val = document.getElementById("r1Val");
    const r2Val = document.getElementById("r2Val");

    const vadcBar = document.getElementById("vadcBar");
    const pcbVerdict = document.getElementById("pcbVerdict");
    const pcbStatus = document.getElementById("pcbStatus");

    function updatePcb() {
        const vbat = Number(vbatSlider.value);
        const r1 = Number(r1Slider.value);
        const r2 = Number(r2Slider.value);
        vbatVal.textContent = vbat.toFixed(1);
        r1Val.textContent = r1;
        r2Val.textContent = r2;

        const vadc = vbat * (r2 / (r1 + r2));
        const currentMa = vbat / (r1 + r2);

        vadcBar.style.width = Math.min(340, Math.round(vadc * 60)) + "px";

        if(vadc >3.3){
            vadcBar.className = "bar red";
            pcbVerdict.textContent = "CHIP FRIED";
        }
        else{
            vadcBar.className = "bar green";
            pcbVerdict.textContent = "Safe for 3.3V Flight Controller!"
        }
        pcbStatus.textContent = "Chip ADC Voltage: " + vadc.toFixed(2) + "V | Divider Current: " + currentMa.toFixed(2) + " mA";
        vadc.toFixed(2)

    }
    vbatSlider.addEventListener("input", updatePcb);
    r1Slider.addEventListener("input", updatePcb);
    r2Slider.addEventListener("input", updatePcb);
    updatePcb();

})();