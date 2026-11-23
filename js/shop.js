const filterButtons = document.querySelectorAll(".filter-dropdown button");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category; //In JavaScript, button.dataset.category reads or sets the value of a custom data-category attribute on a HTML <button> element.

        productCards.forEach(card => {

            if (category === "all" || card.dataset.category === category) {
                card.style.display = ""; //An empty display value basically removes the inline display: none that JavaScript may have applied. 
            } else {
                card.style.display = "none";
            }

        });

    });

});