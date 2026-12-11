console.log("Script loaded successfully.");
const ButtonKhoi6=document.getElementById("button_khoi6");
const ButtonKhoi7=document.getElementById("button_khoi7");
const ButtonKhoi8=document.getElementById("button_khoi8");
const ButtonKhoi9=document.getElementById("button_khoi9");
const ButtonStart=document.getElementById("button_start");
const DivChooseKhoi=document.getElementById("choose_khoi");
const DivRollKhoi=document.getElementById("roll_khoi");
const ButtonLeave=document.getElementById("button_leave");
const DivCount=document.getElementById("count");
const CountValue=document.getElementById("count_value");

const khoi = {
    "khoi6": {
        "name": "Khối 6",
        "html": ButtonKhoi6,
        "value": "khoi6",
        "folder": "Khoi 6"
    },
    "khoi7": {
        "name": "Khối 7",
        "html": ButtonKhoi7,
        "value": "khoi7",
        "folder": "Khoi 7"
    },
    "khoi8": {
        "name": "Khối 8",
        "html": ButtonKhoi8,
        "value": "khoi8",
        "folder": "Khoi 8"
    },
    "khoi9": {
        "name": "Khối 9",
        "html": ButtonKhoi9,
        "value": "khoi9",
        "folder": "Khoi 9"
    }
}
var selectedKhoi = null;
var dir = null;

fetch('./../Data/DIR.json') 
  .then(response => response.json()) 
  .then(data => {
    dir = data;
   
  })
  .catch(error => console.error("Lỗi đọc file:", error));

function ChooseKhoi(id) {
    selectedKhoi = khoi[id];
    let l = Object.keys(khoi); 
    for (let i = 0; i < l.length; i++) {
        let btn = document.getElementById("button_" + l[i]);
        if (btn) btn.style.border = "0px solid black";
    }
    let activeBtn = document.getElementById("button_" + id);
    if (activeBtn) activeBtn.style.border = "4px solid white";
}

function start(data) {
    if (dir && data) {
        var files = dir[data.folder].files;
        var names = dir[data.folder].names;
        var loopspans = [];
        for (let i = 0; i < files.length; i++) {
            let file = files[i];
            let name = names[i];
            let lopspan = document.createElement("span");
            loopspans.push(lopspan);
            DivRollKhoi.appendChild(lopspan);
            lopspan.className = "lopspan";
            let h2 = document.createElement("h2");
            h2.textContent = name;
            lopspan.appendChild(h2);
        }
        const steps = ["3", "2", "1", "!!!!"];
        DivCount.style.display = "flex";
        const timer = setInterval(() => {
            if (steps.length > 0) {
                CountValue.textContent = steps.shift();
            } else {
                clearInterval(timer);
                DivCount.style.display = "none";
            }
        }, 1000)
    }   
}

if (ButtonKhoi6) {
    ButtonKhoi6.addEventListener("click", function() {
        ChooseKhoi("khoi6");
    });
}
if (ButtonKhoi7) {
    ButtonKhoi7.addEventListener("click", function() {
        ChooseKhoi("khoi7");
    });
}
if (ButtonKhoi8) {
    ButtonKhoi8.addEventListener("click", function() {
        ChooseKhoi("khoi8");
    });
}
if (ButtonKhoi9) {
    ButtonKhoi9.addEventListener("click", function() {
        ChooseKhoi("khoi9");
    });
}
if (ButtonStart) {
    ButtonStart.addEventListener("click", function() {
        if (selectedKhoi) {
            DivChooseKhoi.style.display = "none";
            ButtonStart.style.display = "none";
            ButtonLeave.style.display = "block";
            start(selectedKhoi);
        }       
    });
}

if (ButtonLeave) {
    ButtonLeave.addEventListener("click", function() {
        location.reload();
    });
}