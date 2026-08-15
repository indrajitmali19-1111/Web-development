const searchInput=document.getElementById("productSearch");
const products=document.querySelectorAll(".product-item");
searchInput.addEventListener("keyup",function(){
 const searchText=searchInput.value.toLowerCase();
 products.forEach(function(product){
  const productText=product.innerText.toLowerCase();
  product.style.display=productText.includes(searchText)?"":"none";
 });
});