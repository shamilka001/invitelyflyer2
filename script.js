const cover = document.getElementById("cover");
const startBtn = document.getElementById("startBtn");
const music = document.getElementById("bg-music");


window.addEventListener("load", ()=>{

music.play().catch(()=>{

console.log("Autoplay blocked");

});

});


startBtn.addEventListener("click", ()=>{

cover.style.display="none";

});