ButtonKhoi6=document.getElementById("button_khoi6");
ButtonKhoi7=document.getElementById("button_khoi7");
ButtonKhoi8=document.getElementById("button_khoi8");
ButtonKhoi9=document.getElementById("button_khoi9");
DivChooseKhoi=document.getElementById("div_choose_khoi");

function StopChooseKhoi() {
    DivChooseKhoi.style.display = "none";
}

if (ButtonKhoi6) {
    ButtonKhoi6.addEventListener("click", function() {
        StopChooseKhoi();
    });
}
if (ButtonKhoi7) {
    ButtonKhoi7.addEventListener("click", function() {
        StopChooseKhoi();
    });
}
if (ButtonKhoi8) {
    ButtonKhoi8.addEventListener("click", function() {
        StopChooseKhoi();
    });
}
if (ButtonKhoi9) {
    ButtonKhoi9.addEventListener("click", function() {
        StopChooseKhoi();
    });
}