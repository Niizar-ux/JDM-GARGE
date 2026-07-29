//==============================
// MOBILE MENU
//==============================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

//==============================
// CLOSE MENU WHEN CLICK LINK
//==============================

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});

//==============================
// NAVBAR SCROLL
//==============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.style.background = "#000";

        navbar.style.transition = ".4s";

        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.4)";

    }

    else{

        navbar.style.background = "rgba(0,0,0,.35)";

        navbar.style.boxShadow = "none";

    }

});

//==============================
// SCROLL REVEAL
//==============================

const reveal = document.querySelectorAll(
".card,.history-image,.history-text,.gallery-grid img,.contact form"
);

function revealSection(){

    const windowHeight = window.innerHeight;

    reveal.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        if(top < windowHeight-100){

            item.style.opacity="1";

            item.style.transform="translateY(0)";

        }

    });

}

reveal.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(80px)";

    item.style.transition=".8s";

});

window.addEventListener("scroll",revealSection);

revealSection();

//==============================
// HERO PARALLAX
//==============================

const hero = document.querySelector(".hero");

window.addEventListener("scroll",()=>{

    hero.style.backgroundPositionY = window.scrollY * 0.5 + "px";

});

//==============================
// BUTTON RIPPLE
//==============================

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

btn.style.setProperty("--x",x+"px");
btn.style.setProperty("--y",y+"px");

});

});

//==============================
// GALLERY CLICK EFFECT
//==============================

document.querySelectorAll(".gallery-grid img").forEach(img=>{

img.addEventListener("click",()=>{

img.style.transform="scale(1.12)";

setTimeout(()=>{

img.style.transform="scale(1)";

},250);

});

});

//==============================
// ACTIVE MENU
//==============================

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

const height=section.offsetHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

links.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
//==============================
// LOADER
//==============================

window.addEventListener("load",()=>{

const loader=document.getElementById("loader");

setTimeout(()=>{

loader.classList.add("loader-hide");

},1800);

});
//==============================
// BACK TO TOP
//==============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.classList.add("show");

}else{

topBtn.classList.remove("show");

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});
//==============================
// COUNTER
//==============================

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const speed=80;

const inc=target/speed;

if(count<target){

counter.innerText=Math.ceil(count+inc);

setTimeout(update,30);

}else{

counter.innerText=target;

}

};

update();

});
//==============================
// MOUSE GLOW
//==============================

const glow=document.createElement("div");

glow.className="mouse-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});
//==============================
// LIGHTBOX GALLERY
//==============================

const galleryImages=document.querySelectorAll(".gallery-grid img");

const lightbox=document.querySelector(".lightbox");

const lightboxImg=document.getElementById("lightbox-img");

const closeBtn=document.querySelector(".close-lightbox");

galleryImages.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.classList.add("active");

lightboxImg.src=img.src;

});

});

closeBtn.addEventListener("click",()=>{

lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("active");

}

});
//==============================
// ESC TO CLOSE
//==============================

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

lightbox.classList.remove("active");

}

});
//==============================
// CAR SLIDER
//==============================

const slides=document.querySelectorAll(".slide");

const next=document.querySelector(".next");

const prev=document.querySelector(".prev");

let index=0;

function showSlide(n){

slides.forEach(slide=>{

slide.classList.remove("active");

});

slides[n].classList.add("active");

}

next.addEventListener("click",()=>{

index++;

if(index>=slides.length){

index=0;

}

showSlide(index);

});

prev.addEventListener("click",()=>{

index--;

if(index<0){

index=slides.length-1;

}

showSlide(index);

});

// Auto Slide

setInterval(()=>{

index++;

if(index>=slides.length){

index=0;

}

showSlide(index);

},5000);
//==============================
// SCROLL PROGRESS
//==============================

const progressBar=document.getElementById("progress-bar");

window.addEventListener("scroll",()=>{

const totalHeight=document.documentElement.scrollHeight-window.innerHeight;

const progress=(window.scrollY/totalHeight)*100;

progressBar.style.width=progress+"%";

});
//==============================
// CUSTOM CURSOR
//==============================

const cursor=document.createElement("div");

cursor.classList.add("cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

document.querySelectorAll("a,button,.card,.legend-card").forEach(item=>{

item.addEventListener("mouseenter",()=>{

cursor.classList.add("active");

});

item.addEventListener("mouseleave",()=>{

cursor.classList.remove("active");

});

});