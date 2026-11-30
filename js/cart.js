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

// ============ WHATSAPP CHECKOUT ============

// Country code + number, no "+" and no spaces (Egypt example: 201012345678)
const WHATSAPP_NUMBER = "201008897205";

const governorates = [
    "Cairo", "Giza", "Alexandria", "Qalyubia", "Port Said", "Suez",
    "Dakahlia", "Sharqia", "Gharbia", "Monufia", "Beheira", "Kafr El Sheikh",
    "Damietta", "Ismailia", "North Sinai", "South Sinai", "Red Sea", "Matrouh",
    "Faiyum", "Beni Suef", "Minya", "Asyut", "Sohag", "Qena", "Luxor",
    "Aswan", "New Valley"
];

// build the form and put it inside the cart drawer
const checkoutForm = document.createElement("form");
checkoutForm.id = "checkout-form";
checkoutForm.className = "checkout-form";

checkoutForm.innerHTML = `
    <button type="button" class="checkout-back" id="checkout-back">← Back to cart</button>

    <h3>Delivery details</h3>

    <label>Full name
        <input type="text" name="name" autocomplete="name" required>
    </label>

    <label>Phone number
        <input type="tel" name="phone" autocomplete="tel" inputmode="tel"
               pattern="01[0125][0-9]{8}" placeholder="01012345678"
               title="11-digit Egyptian mobile number, for example 01012345678" required>
    </label>

    <label>Governorate
        <select name="governorate" required>
            <option value="">Select governorate</option>
            ${governorates.map(g => `<option value="${g}">${g}</option>`).join("")}
        </select>
    </label>

    <label>Address
        <textarea name="address" autocomplete="street-address" required></textarea>
    </label>

    <label>Notes (optional)
        <textarea name="notes"></textarea>
    </label>

    <p class="checkout-total"><span>Total</span><span id="checkout-total">EGP 0</span></p>

    <button type="submit" class="primary-button">Send order on WhatsApp</button>
`;

cartSidebar.appendChild(checkoutForm);


function getCartTotal() {

    let sum = 0;

    cart.forEach(item => {
        sum += item.product.price * item.quantity;
    });

    return sum;
}


function buildOrderMessage(data) {

    let message = "Hello Néva! I'd like to place an order.\n\n";

    message += "Name: " + data.name + "\n";
    message += "Phone: " + data.phone + "\n";
    message += "Governorate: " + data.governorate + "\n";
    message += "Address: " + data.address + "\n";

    if (data.notes) {
        message += "Notes: " + data.notes + "\n";
    }

    message += "\nOrder:\n";

    cart.forEach((item, index) => {
        const lineTotal = item.product.price * item.quantity;
        message += (index + 1) + ". " + item.product.name +
                   " x" + item.quantity + " - EGP " + lineTotal + "\n";
    });

    message += "\nTotal: EGP " + getCartTotal();

    return message;
}


// Checkout button: show the form
const checkoutButton = document.getElementById("checkout-button");

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        return;
    }

    document.getElementById("checkout-total").textContent = "EGP " + getCartTotal();
    cartSidebar.classList.add("checkout-mode");
});

// Back to cart
document.getElementById("checkout-back").addEventListener("click", () => {
    cartSidebar.classList.remove("checkout-mode");
});

// Closing the drawer also resets it to the cart view
closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("checkout-mode");
});


// Submit: open WhatsApp with the order
checkoutForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (cart.length === 0) {
        return;
    }

    const formData = new FormData(checkoutForm);

    const data = {
        name: formData.get("name").trim(),
        phone: formData.get("phone").trim(),
        governorate: formData.get("governorate"),
        address: formData.get("address").trim(),
        notes: formData.get("notes").trim()
    };

    const url = "https://wa.me/" + WHATSAPP_NUMBER +
                "?text=" + encodeURIComponent(buildOrderMessage(data));

    const whatsappWindow = window.open(url, "_blank");

    if (!whatsappWindow) {
        window.location.href = url;   // pop-up blocked: open in this tab instead
    }

    // clear the cart and go back to the cart view
    cart.length = 0;
    renderCart();
    checkoutForm.reset();
    cartSidebar.classList.remove("checkout-mode");

    cartItems.innerHTML = "<p>Thank you! Your orders was sent to WhatsApp.</p>";
});