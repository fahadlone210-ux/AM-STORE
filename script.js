function updateCartCount(){

let cart = JSON.parse(
localStorage.getItem("cart")
) || [];

let count = document.getElementById(
"cartCount"
);

if(count){

count.innerText = cart.length;

}

}

updateCartCount();