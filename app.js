
const toggle = document.getElementById("toggle");

const prices = document.querySelectorAll(".price");

toggle.addEventListener("change", function () {

    prices.forEach(function(price) {

        if (toggle.checked) {

            price.textContent = "$" + price.dataset.year;

        } else {

            price.textContent = "$" + price.dataset.month;

        }

    });

});
