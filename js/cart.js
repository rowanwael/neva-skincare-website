const adcButtons = document.querySelectorAll(".product-card button");
let count = document.getElementById("cart-count");
let cartCount = 0;

adcButtons.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        count.textContent = cartCount;
    })
})