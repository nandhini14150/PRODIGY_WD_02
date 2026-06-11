let sec=0;
let timer;

function update(){
sec++;

let m=Math.floor(sec/60);
let s=sec%60;

document.getElementById("time").innerHTML=
`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

function start(){
timer=setInterval(update,1000);
}

function pause(){
clearInterval(timer);
}

function reset(){
clearInterval(timer);
sec=0;
document.getElementById("time").innerHTML="00:00:00";
}