/* ===================================
   Friendship Day Website
   Version 2.0
=================================== */

// ---------- Elements ----------

const startBtn = document.getElementById("startBtn");

const nextBtn = document.getElementById("nextBtn");
const nextBtn2 = document.getElementById("nextBtn2");
const nextBtn3 = document.getElementById("nextBtn3");
const nextBtn4 = document.getElementById("nextBtn4");
const nextBtn5 = document.getElementById("nextBtn5");
const nextBtn6 = document.getElementById("nextBtn6");
const nextBtn7 = document.getElementById("nextBtn7");
const nextBtnGallery =
document.getElementById("nextBtnGallery");

const gallery =
document.getElementById("gallery");
const imageViewer =
document.getElementById("imageViewer");

const viewerImage =
document.getElementById("viewerImage");

const closeViewer =
document.getElementById("closeViewer");

const galleryImages =
document.querySelectorAll(".photoBox img");

let currentImageIndex = 0;
const letter1 =
document.getElementById("letter1");

const nextBtnLetter1 =
document.getElementById("nextBtnLetter1");
const letter2 =
document.getElementById("letter2");

const nextBtnLetter2 =
document.getElementById("nextBtnLetter2");
const ending =
document.getElementById("ending");
const infinityScreen =
document.getElementById("infinityScreen");
const chapter5 = document.getElementById("chapter5");
const chapter6 = document.getElementById("chapter6");
const chapter7 = document.getElementById("chapter7");
const welcome = document.getElementById("welcome");
const chapter1 = document.getElementById("chapter1");
const chapter2 = document.getElementById("chapter2");
const chapter3 = document.getElementById("chapter3");
const chapter4 = document.getElementById("chapter4");

const petals = document.getElementById("petals");
const loader =
document.getElementById("loader");

const app =
document.getElementById("app");
// ---------- Petals ----------

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=
(6+Math.random()*4)+"s";

petal.style.fontSize=
(16+Math.random()*12)+"px";

petals.appendChild(petal);

setTimeout(()=>{

petal.remove();

},10000);

}

setInterval(createPetal,500);
/* ===========================
   Premium Loader
=========================== */

app.style.visibility = "hidden";

window.addEventListener("DOMContentLoaded",()=>{

setTimeout(()=>{

loader.classList.add("hide");

app.style.visibility="visible";

},2500);

});
// ---------- Utility ----------

function hideAll(){

welcome.classList.remove("active","show");
chapter1.classList.remove("show");
chapter2.classList.remove("show");
chapter3.classList.remove("show");
chapter4.classList.remove("show");
chapter5.classList.remove("show");
chapter6.classList.remove("show");
chapter7.classList.remove("show");
gallery.classList.remove("show");
letter1.classList.remove("show");
letter2.classList.remove("show");
ending.classList.remove("show");
infinityScreen.classList.remove("show");
}

// ---------- Navigation ----------

startBtn.addEventListener("click",()=>{

hideAll();

chapter1.classList.add("show");

});

nextBtn.addEventListener("click",()=>{

hideAll();

chapter2.classList.add("show");

});

nextBtn2.addEventListener("click",()=>{

hideAll();

chapter3.classList.add("show");

});

nextBtn3.addEventListener("click",()=>{

hideAll();

chapter4.classList.add("show");

});

nextBtn4.addEventListener("click",()=>{

hideAll();

chapter5.classList.add("show");

});

nextBtn5.addEventListener("click",()=>{

hideAll();

chapter6.classList.add("show");

});

nextBtn6.addEventListener("click",()=>{

hideAll();

chapter7.classList.add("show");

});

nextBtn7.addEventListener("click",()=>{

hideAll();

gallery.classList.add("show");

});

nextBtnGallery.addEventListener("click",()=>{

hideAll();

letter1.classList.add("show");
revealLetter(letter1);
});

nextBtnLetter1.addEventListener("click",()=>{

hideAll();

letter2.classList.add("show");
revealLetter(letter2);
});

nextBtnLetter2.addEventListener("click",()=>{

hideAll();

ending.classList.add("show");

/* 9 sec baad Infinity Screen */

setTimeout(()=>{

hideAll();

infinityScreen.classList.add("show");

},5000);

});
/* ===========================
   Letter Reveal
=========================== */

function revealLetter(section){

const text =
section.querySelector(".subtitle");

if(!text) return;

text.classList.remove("revealText");

setTimeout(()=>{

text.classList.add("revealText");

},250);

}
/* ===========================
   Premium Gallery Viewer
=========================== */

galleryImages.forEach((img,index)=>{

img.addEventListener("click",()=>{

currentImageIndex=index;

viewerImage.src=img.src;

viewerImage.alt=img.alt;

imageViewer.classList.add("show");

});

});

closeViewer.addEventListener("click",()=>{

imageViewer.classList.remove("show");

});

imageViewer.addEventListener("click",(e)=>{

if(e.target===imageViewer){

imageViewer.classList.remove("show");

}

});

/* ---------- Swipe ---------- */

let startX=0;

imageViewer.addEventListener("touchstart",(e)=>{

startX=e.touches[0].clientX;

});

imageViewer.addEventListener("touchend",(e)=>{

const endX=e.changedTouches[0].clientX;

const diff=endX-startX;

if(Math.abs(diff)<50) return;

if(diff<0){

currentImageIndex++;

}else{

currentImageIndex--;

}

if(currentImageIndex<0){

currentImageIndex=galleryImages.length-1;

}

if(currentImageIndex>=galleryImages.length){

currentImageIndex=0;

}

viewerImage.src=

galleryImages[currentImageIndex].src;

viewerImage.alt=

galleryImages[currentImageIndex].alt;

});
/* ===========================
   Music
=========================== */

const bgMusic =
document.getElementById("bgMusic");

const musicBtn =
document.getElementById("musicBtn");

let playing=false;

musicBtn.addEventListener("click",()=>{

if(!playing){

bgMusic.play().catch(error=>{
    console.log(error);
});

musicBtn.innerHTML="🔊";

playing=true;

}else{

bgMusic.pause();

musicBtn.innerHTML="🎵";

playing=false;

}

});