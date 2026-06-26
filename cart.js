function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let countElement = document.getElementById("cartCount");

    if (countElement) {

        countElement.innerText = cart.length;

        countElement.classList.remove("cart-bounce");

        void countElement.offsetWidth;

        countElement.classList.add("cart-bounce");
    }
}

function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
}

function goToCheckout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
});