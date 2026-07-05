const CART_API = "http://localhost:5000/api/cart";
const ORDER_API = "http://localhost:5000/api/orders";

const API_URL = "http://localhost:5000";

const token = localStorage.getItem("token");

if (!token) {

    window.location.href = "login.html";

}

async function loadCart() {

    const response = await fetch(CART_API, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const cart = await response.json();

    console.log("Cart:", cart);
console.log("Items:", cart.items);

    const container = document.getElementById("cartItems");

    container.innerHTML = "";

    let total = 0;

    if (!cart || !cart.items || cart.items.length === 0) {

        container.innerHTML = `

        <div class="empty-cart">

            <h2>Your Cart is Empty 🛒</h2>

            <p>Add some amazing products to your cart.</p>

            <a href="index.html" class="primary-btn">

                Continue Shopping

            </a>

        </div>

        `;

        document.getElementById("totalPrice").innerText = 0;

        return;
    }

    cart.items.forEach(item => {

         console.log("Rendering:", item);

    if (!item.product) {
        console.log("Product not populated:", item);
        return;
    }

    total += item.product.price * item.quantity;

    container.innerHTML += `
        <div class="cart-item">

            <img
                src="${API_URL}${item.product.image}"
                alt="${item.product.name}">

            <div class="item-info">

                <h3>${item.product.name}</h3>

                <p class="item-price">
                    ₹${item.product.price}
                </p>

                <div class="quantity">
                    <span>Quantity : ${item.quantity}</span>
                </div>

            </div>

            <button
                class="remove-btn"
                onclick="removeItem('${item.product._id}')">

                <i class="ri-delete-bin-6-line"></i>

            </button>

        </div>
    `;
});

    document.getElementById("totalPrice").innerText = total;

}



async function removeItem(productId){

await fetch(

`${CART_API}/${productId}`,

{

method:"DELETE",

headers:{

Authorization:`Bearer ${token}`

}

}

);

loadCart();

}


async function checkout(){

const response = await fetch(

ORDER_API,

{

method:"POST",

headers:{

Authorization:`Bearer ${token}`

}

}

);

const data = await response.json();

if(response.ok){

alert("Order placed successfully 🎉");

loadCart();

}else{

alert(data.message);

}

}


loadCart();