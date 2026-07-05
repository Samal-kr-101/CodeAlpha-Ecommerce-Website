const API = "http://localhost:5000/api/products";


const API_URL = "http://localhost:5000";


async function loadProducts() {

    try {

        const response = await fetch(API);

        const products = await response.json();

        const container = document.getElementById("products-grid");

        container.innerHTML = "";

        if (!products.length) {

            container.innerHTML = `
                <h2 style="text-align:center;">
                    No Products Found
                </h2>
            `;

            return;

        }

        products.forEach(product => {

            container.innerHTML += `

            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${API_URL}${product.image}"
                        alt="${product.name}">

                    <span class="product-badge">

                        New

                    </span>

                </div>

                <div class="product-content">

                    <h3>

                        ${product.name}

                    </h3>

                    <p>

                        ${product.description}

                    </p>

                    <div class="product-footer">

                        <h2>

                            ₹${product.price}

                        </h2>

                        <button
                            class="primary-btn"
                            onclick="viewProduct('${product._id}')">

                            View Details

                        </button>

                    </div>

                </div>

            </div>

            `;

        });

    } catch (error) {

        console.log(error);

    }

}

loadProducts();

function viewProduct(id) {

    window.location.href = `product.html?id=${id}`;

}

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "login.html";

}

/* ===========================
        MOBILE MENU
=========================== */

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (mobileMenu.classList.contains("active")) {

            icon.classList.remove("ri-menu-3-line");
            icon.classList.add("ri-close-line");

        } else {

            icon.classList.remove("ri-close-line");
            icon.classList.add("ri-menu-3-line");

        }

    });

}

/* ===========================
        HIDE SEARCH ON SCROLL
=========================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 100) {

        header.classList.add("hide-search");

    } else {

        header.classList.remove("hide-search");

    }

});