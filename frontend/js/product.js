const API = "http://localhost:5000/api/products";
const CART_API = "http://localhost:5000/api/cart";


const API_URL = "http://localhost:5000";

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function loadProduct() {
    try {

        if (!productId) {
            document.getElementById("productDetails").innerHTML =
                "<h2>Product not found 😢</h2>";
            return;
        }

        document.getElementById("productDetails").innerHTML =
            "<h2 style='text-align:center;'>Loading Product...</h2>";

        const response = await fetch(`${API}/${productId}`);

        if (!response.ok) {
            throw new Error("Failed to load product");
        }

        const product = await response.json();

        document.getElementById("productDetails").innerHTML = `
        <div class="product-details-card">

            <div class="product-image">

                <img src="${API_URL}${product.image}" alt="${product.name}">

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h1>${product.name}</h1>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-price">
                    ₹${product.price}
                </div>

                <div class="product-stock">
                    ${
                        product.stock > 0
                            ? `✅ In Stock (${product.stock})`
                            : `❌ Out of Stock`
                    }
                </div>

                <div class="quantity-box">

                    <label for="quantity">
                        Quantity
                    </label>

                    <input
                        id="quantity"
                        type="number"
                        value="1"
                        min="1"
                        max="${product.stock}"
                    >

                </div>

                <button
                    class="cart-button"
                    onclick="addToCart()"
                    ${product.stock <= 0 ? "disabled" : ""}
                >
                    Add To Cart 🛒
                </button>

            </div>

        </div>
        `;

    } catch (err) {

        console.error(err);

        document.getElementById("productDetails").innerHTML =
            "<h2>Something went wrong 😢</h2>";

    }
}

loadProduct();

async function addToCart() {

    try {

        const token = localStorage.getItem("token");

        if (!token) {

            alert("Please login first");

            window.location.href = "login.html";

            return;

        }

        const quantity = Math.max(
            1,
            Number(document.getElementById("quantity").value || 1)
        );

        const response = await fetch(CART_API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                productId,

                quantity

            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message || "Failed to add to cart");

        }

        alert("✅ Product added to cart!");

    } catch (err) {

        console.error(err);

        alert(err.message);

    }
}