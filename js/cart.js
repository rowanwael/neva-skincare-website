const adcButtons = document.querySelectorAll(".product-card button");

const count = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("cart-total");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

adcButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".product-card");
        const productId = card.dataset.productId;

        const product = products.find(
            item => item.id === productId
        );

        const existingItem = cart.find(
            item => item.product.id === productId
        );

        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({
                product: product,
                quantity: 1
            });

        }

        renderCart();

        console.log(cart);
    });

});


function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        count.textContent = 0;
        total.textContent = "EGP 0";
        localStorage.setItem("cart", JSON.stringify(cart));

        return;
    }

    cart.forEach(item => {

        const product = item.product;

        cartItems.innerHTML += `
            <div class="cart-item" data-product-id="${product.id}">

                <img 
                    src="${product.image}" 
                    alt="${product.name}"
                >

                <div>

                    <h3>${product.name}</h3>

                    <p>EGP ${product.price}</p>

                    <div class="quantity">

                        <button 
                            type="button" 
                            class="quantity-minus"
                        >
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button 
                            type="button" 
                            class="quantity-plus"
                        >
                            +
                        </button>

                    </div>

                </div>

                <button 
                    type="button" 
                    class="remove-button"
                >
                    Remove
                </button>

            </div>
        `;

    });


    // REMOVE PRODUCT

    const removeButtons = document.querySelectorAll(".remove-button");

    removeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".cart-item");
            const productId = card.dataset.productId;

            const itemIndex = cart.findIndex(
                item => item.product.id === productId
            );

            cart.splice(itemIndex, 1);

            renderCart();

        });

    });


    // INCREASE QUANTITY

    const plusButtons = document.querySelectorAll(".quantity-plus");

    plusButtons.forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".cart-item");
            const productId = card.dataset.productId;

            const item = cart.find(
                item => item.product.id === productId
            );

            item.quantity++;

            renderCart();

        });

    });


    // DECREASE QUANTITY

    const minusButtons = document.querySelectorAll(".quantity-minus");

    minusButtons.forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".cart-item");
            const productId = card.dataset.productId;

            const item = cart.find(
                item => item.product.id === productId
            );

            if (item.quantity > 1) {

                item.quantity--;

            }

            else {

                const itemIndex = cart.findIndex(
                    item => item.product.id === productId
                );

                cart.splice(itemIndex, 1);

                renderCart();
            }

            renderCart();

        });

    });


    // UPDATE CART COUNT

    let cartCount = 0;

    cart.forEach(item => {

        cartCount += item.quantity;

    });

    count.textContent = cartCount;


    // UPDATE SUBTOTAL

    let cartTotal = 0;

    cart.forEach(item => {

        cartTotal += item.product.price * item.quantity;

    });

    total.textContent = `EGP ${cartTotal}`;

    localStorage.setItem("cart", JSON.stringify(cart));

}

renderCart();

const cartButton = document.getElementById("cart-button");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");

cartButton.addEventListener("click", () => {
    cartSidebar.classList.add("open");
});

closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("open");
});