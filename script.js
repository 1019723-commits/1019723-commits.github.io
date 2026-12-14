// Shared navigation + footer
const pages=[["index.html","Popular and upcoming games"],["new-projects.html","New projects"],["feedback.html","Feedback"],["gameplay.html","Game play"],["gallery.html","Gallery"],["about-us.html","About us"],["about-game.html","About the game"]];
const here=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",'<nav aria-label="Main"><a class="logo" href="index.html">🎮 Logo game play</a>'+pages.map(([h,t])=>`<a href="${h}"${h===here?' class="active" aria-current="page"':""}>${t}</a>`).join("")+"</nav>");
document.body.insertAdjacentHTML("beforeend","<footer>© "+new Date().getFullYear()+" Game Play. Built with HTML, CSS and JavaScript.</footer>");

// Gallery: filter + lightbox
const tags=document.querySelectorAll(".tags button[data-f]"),cards=document.querySelectorAll(".card[data-cat]");
tags.forEach(b=>b.onclick=()=>{tags.forEach(x=>x.classList.remove("on"));b.classList.add("on");
 cards.forEach(c=>c.style.display=(b.dataset.f==="all"||c.dataset.cat===b.dataset.f)?"":"none")});
const lb=document.getElementById("lightbox");
if(lb){cards.forEach(c=>c.onclick=()=>{const a=c.querySelector(".art,img");const box=lb.firstElementChild;
 box.className=a.className.replace("art","");box.style.backgroundImage=(a.style.backgroundImage.match(/url\([^)]*\)/)||[""])[0];box.textContent=c.dataset.title;lb.classList.add("open")});
 lb.onclick=()=>lb.classList.remove("open");addEventListener("keydown",e=>e.key==="Escape"&&lb.classList.remove("open"))}

// Feedback form: star rating, saved in this browser
const form=document.getElementById("fbForm");
if(form){let rating=0;const stars=[...document.querySelectorAll(".stars button")],list=document.getElementById("fbList"),msg=document.getElementById("msg");
 const load=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("fb")||"[]")}catch(e){}return d};
 const show=()=>{list.innerHTML=load().map(f=>`<div class="fb"><b></b> ${"★".repeat(f.r)}<br></div>`).join("");
  list.querySelectorAll(".fb").forEach((el,i)=>{const f=load()[i];el.querySelector("b").textContent=f.n;el.append(f.m)})};
 stars.forEach((s,i)=>s.onclick=()=>{rating=i+1;stars.forEach((x,j)=>x.classList.toggle("on",j<rating))});
 form.onsubmit=e=>{e.preventDefault();if(!rating){msg.textContent="Choose a star rating first.";return}
  const d=load();d.unshift({n:form.name.value.trim(),m:form.message.value.trim(),r:rating});
  try{localStorage.setItem("fb",JSON.stringify(d.slice(0,20)))}catch(e){}
  form.reset();rating=0;stars.forEach(x=>x.classList.remove("on"));msg.textContent="Thanks! Your feedback was sent.";show()};
 show()}
