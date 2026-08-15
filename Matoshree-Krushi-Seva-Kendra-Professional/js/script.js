const search=document.getElementById("search");
const cards=[...document.querySelectorAll(".product")];
const filters=[...document.querySelectorAll(".filter")];
function render(){
 const q=search.value.toLowerCase().trim();
 const active=document.querySelector(".filter.active").dataset.filter;
 cards.forEach(card=>{
   const text=card.innerText.toLowerCase();
   const category=card.dataset.category;
   const okText=text.includes(q);
   const okCat=active==="all"||category===active;
   card.style.display=(okText&&okCat)?"":"none";
 });
}
search.addEventListener("input",render);
filters.forEach(btn=>btn.addEventListener("click",()=>{
 filters.forEach(x=>x.classList.remove("active"));
 btn.classList.add("active");render();
}));