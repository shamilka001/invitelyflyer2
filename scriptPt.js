const petalImages = [
"p1.png",
"p2.png",
"p3.png",
"p4.png"
];

function createPetal(x,y){

const petal=document.createElement("img");

petal.className="petal";

/* RANDOM PETAL IMAGE */
const randomImage =
petalImages[Math.floor(Math.random()*petalImages.length)];

petal.src=randomImage;

petal.style.left=x+"px";
petal.style.top=y+"px";

/* random size */
petal.style.width=(20+Math.random()*25)+"px";

/* random speed */
petal.style.animationDuration=(2+Math.random()*3)+"s";

/* random rotation */
petal.style.transform="rotate("+Math.random()*360+"deg)";

document.body.appendChild(petal);

setTimeout(()=>{
petal.remove();
},5000);

}

document.addEventListener("touchmove",(e)=>{

const touch=e.touches[0];

for(let i=0;i<3;i++){

createPetal(
touch.clientX+(Math.random()*40-20),
touch.clientY+(Math.random()*40-20)
);

}

});

document.addEventListener("mousemove",(e)=>{

if(e.buttons!==1) return;

for(let i=0;i<3;i++){

createPetal(
e.clientX+(Math.random()*40-20),
e.clientY+(Math.random()*40-20)
);

}

});