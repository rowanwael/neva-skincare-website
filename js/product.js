const params = new URLSearchParams(window.location.search); 
//window.location.search: This gets the query string part of the current URL, starting from the question mark
//new URLSearchParams(...): This initializes a utility object that automatically splits the string into accessible key-value pairs.

const productId = params.get("id");
const product = products.find(item => item.id === productId);

if (product) {

    document.getElementById("product-name").textContent = product.name;

    document.getElementById("product-description").textContent =
        product.description;

    document.getElementById("product-price").textContent =
        `EGP ${product.price}`;

    document.getElementById("product-image").src =
        product.image;

    document.getElementById("product-image").alt =
        product.name;

    document.getElementById("how-to-use").textContent =
        product.howToUse;

    document.getElementById("ingredients").textContent =
        product.ingredients;

} else {

    document.querySelector("main").innerHTML = `
        <section>
            <h1>Product not found</h1>
            <p>Sorry, we couldn't find that product.</p>
            <a href="shop.html">Return to Shop</a>
        </section>
    `;
}