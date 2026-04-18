const overlay =
document.getElementById("overlay");


overlay.addEventListener("click",()=>{

overlay.classList.add("open");


/* wait for animation */

setTimeout(()=>{

window.location.href="main.html";

},1500);

});