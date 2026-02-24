const menuBtn = document.getElementById("duraiMenuBtn");
const dropdown = document.getElementById("duraiDropdown");

menuBtn.addEventListener("click", () => {

if(dropdown.style.display === "block"){
dropdown.style.display = "none";
}else{
dropdown.style.display = "block";
}

});

// Close when clicking outside
document.addEventListener("click", e => {

if(!menuBtn.contains(e.target) && !dropdown.contains(e.target)){
dropdown.style.display = "none";
}

});


// Time Line

const items=document.querySelectorAll('.durai-experience-item');
const line=document.querySelector('.durai-experience-line');

const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add('active');
}
});
},{threshold:.3});

items.forEach(i=>observer.observe(i));

window.addEventListener('scroll',()=>{
const section=document.querySelector('.durai-experience-section');
const rect=section.getBoundingClientRect();
const win=window.innerHeight;
let progress=Math.min(Math.max((win-rect.top)/rect.height,0),1);
line.style.height=(progress*100)+'%';
});

// Carousel

new Swiper(".durai-portfolio-swiper",{
loop:true,
spaceBetween:25,
autoplay:{delay:2500},
navigation:{
nextEl:".durai-portfolio-next",
prevEl:".durai-portfolio-prev",
},
breakpoints:{
0:{slidesPerView:1},
768:{slidesPerView:2},
1024:{slidesPerView:3}
}
});

document.querySelectorAll('.open-project').forEach(btn=>{
btn.onclick=e=>{
e.preventDefault();
const c=btn.closest('.durai-portfolio-slide');

modalTitle.innerText=c.dataset.title;
modalOverview.innerText=c.dataset.overview;
modalUrl.innerText=c.dataset.url;
modalUrl.href=c.dataset.url;

modalResponsibilities.innerHTML='';
c.dataset.responsibilities.split('|').forEach(r=>modalResponsibilities.innerHTML+=`<li>${r}</li>`);

modalTech.innerHTML='';
c.dataset.tech.split(',').forEach(t=>modalTech.innerHTML+=`<span>${t}</span>`);

modalHighlights.innerHTML='';
c.dataset.highlights.split('|').forEach(h=>modalHighlights.innerHTML+=`<li>${h}</li>`);

projectModal.style.display='flex';
}
});

document.querySelector('.durai-modal-close').onclick=()=>projectModal.style.display='none';


// Why Hire Me Scroll Animation

const hireItems=document.querySelectorAll('.my-hire-scroll-item');

const hireObserver=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add('active');
}
});
},{threshold:.3});

hireItems.forEach(item=>hireObserver.observe(item));

// Education Scroll Animation

const eduItems=document.querySelectorAll('.my-education-scroll-item');

const eduObserver=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add('active');
}
});
},{threshold:.3});

eduItems.forEach(item=>eduObserver.observe(item));

// Contact Scroll
function copyText(id){
const text=document.getElementById(id).innerText;
navigator.clipboard.writeText(text);
alert("Copied!");
}
