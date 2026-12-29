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


    }
    vbatSlider.addEventListener("input", updatePcb);
    r1Slider.addEventListener("input", updatePcb);
    r2Slider.addEventListener("input", updatePcb);
    updatePcb();

})();