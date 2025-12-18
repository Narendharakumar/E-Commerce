const products=[
{id:1,name:"Smart Watch",price:2999,image:"https://via.placeholder.com/300"},
{id:2,name:"Headphones",price:1999,image:"https://via.placeholder.com/300"},
{id:3,name:"Gaming Mouse",price:999,image:"https://via.placeholder.com/300"}
];
let cart=JSON.parse(localStorage.getItem("cart"))||[];
const productContainer=document.querySelector(".products");
const cartItems=document.getElementById("cart-items");
const totalDisplay=document.getElementById("total");
const cartCount=document.getElementById("cart-count");

function renderProducts(){
products.forEach(p=>{
const d=document.createElement("div");
d.className="card";
d.innerHTML=`<img src="${p.image}"><h3>${p.name}</h3><p>₹${p.price}</p><button onclick="addToCart(${p.id})">Add</button>`;
productContainer.appendChild(d);
});
}
function addToCart(id){
const item=products.find(p=>p.id===id);
cart.push(item);
localStorage.setItem("cart",JSON.stringify(cart));
updateCart();
}
function updateCart(){
cartItems.innerHTML="";
let total=0;
cart.forEach(i=>{total+=i.price;cartItems.innerHTML+=`<li>${i.name}-₹${i.price}</li>`});
totalDisplay.textContent=total;
cartCount.textContent=cart.length;
}
renderProducts();updateCart();
