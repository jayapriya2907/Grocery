
const products = [
    {
        name: "Fresh Apples",
        price: 120,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
        description: "Fresh and juicy apples, perfect for healthy snacks."
    },
    {
        name: "Bananas",
        price: 50,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500",
        description: "Naturally sweet bananas, rich in energy."
    },
    {
        name: "Fresh Tomatoes",
        price: 40,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
        description: "Fresh red tomatoes for everyday cooking."
    },
    {
        name: "Potatoes",
        price: 35,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500",
        description: "Quality potatoes for delicious meals."
    },
    {
        name: "Milk",
        price: 60,
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
        description: "Fresh milk for your daily nutrition."
    },
    {
        name: "Fresh Carrots",
        price: 45,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500",
        description: "Crunchy carrots, full of natural goodness."
    },
    {
        name: "Strawberries",
        price: 150,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500",
        description: "Sweet and delicious fresh strawberries."
    },
    {
        name: "Broccoli",
        price: 80,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
        description: "Fresh green broccoli for healthy meals."
    },
    {
        name: "Oranges",
        price: 90,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=500",
        description: "Juicy oranges rich in vitamin C."
    },
    {
        name: "Grapes",
        price: 100,
        category: "Fruits",
        image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500",
        description: "Fresh and sweet grapes."
    },
    {
        name: "Onions",
        price: 35,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500",
        description: "Fresh onions for daily cooking."
    },
    {
        name: "Cucumber",
        price: 30,
        category: "Vegetables",
        image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500",
        description: "Cool and crunchy fresh cucumbers."
    },
    {
        name: "Bread",
        price: 40,
        category: "Bakery",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
        description: "Soft and fresh bakery bread."
    },
    {
        name: "Eggs",
        price: 70,
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500",
        description: "Farm fresh eggs for your meals."
    },
    {
        name: "Butter",
        price: 55,
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500",
        description: "Creamy butter for breakfast and cooking."
    },
    {
        name: "Orange Juice",
        price: 85,
        category: "Drinks",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
        description: "Refreshing orange juice."
    }
];

// Load saved cart
let cart = JSON.parse(localStorage.getItem("groceryCart")) || [];
let orders = JSON.parse(localStorage.getItem("groceryOrders")) || [];

// DISPLAY PRODUCTS

function displayProducts(list = products) {
    const container = document.getElementById("product-container");
    const noProducts = document.getElementById("no-products");

    container.innerHTML = "";

    noProducts.hidden = list.length !== 0;

    list.forEach((product, index) => {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "₹" + product.price;

        const viewButton = document.createElement("button");
        viewButton.className = "view-btn";
        viewButton.textContent = "View Details";
        viewButton.onclick = () => showDetails(index);

        const addButton = document.createElement("button");
        addButton.className = "add-btn";
        addButton.textContent = "Add to Cart";
        addButton.onclick = () => addToCart(index);

        card.append(image, name, price, viewButton, addButton);
        container.appendChild(card);
    });
}

// SEARCH PRODUCTS

function searchProducts() {
    const searchValue = document.getElementById("search")
        .value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchValue) ||
        product.category.toLowerCase().includes(searchValue)
    );

    displayProducts(filtered);
}

// PRODUCT DETAILS

function showDetails(index) {
    const product = products[index];

    document.getElementById("modal-name").textContent = product.name;
    document.getElementById("modal-description").textContent =
        product.description;
    document.getElementById("modal-price").textContent =
        "Price: ₹" + product.price;

    document.getElementById("modal-add").onclick = () => {
        addToCart(index);
        closeDetails();
    };

    document.getElementById("product-modal").style.display = "flex";
}

function closeDetails() {
    document.getElementById("product-modal").style.display = "none";
}

// ADD TO CART

function addToCart(index) {
    const product = products[index];

    const existing = cart.find(item => item.name === product.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    displayCart();

    alert(product.name + " added to cart!");
}

// SAVE CART

function saveCart() {
    localStorage.setItem("groceryCart", JSON.stringify(cart));
}

// DISPLAY CART

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total-price");
    const countElement = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-message">Your cart is empty.</p>';
    }

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("span");
        details.textContent =
            `${item.name} × ${item.quantity} = ₹${itemTotal}`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.onclick = () => removeItem(index);

        row.append(details, removeButton);
        cartItems.appendChild(row);
    });

    totalElement.textContent = total;
    countElement.textContent = count;
}

// REMOVE ITEM

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

// GO TO PAYMENT

function goToPayment() {
    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    document.getElementById("payment").scrollIntoView({
        behavior: "smooth"
    });
}

// PLACE ORDER

document.getElementById("payment-form").addEventListener("submit", function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const method = document.getElementById("payment-method").value;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const order = {
        id: "FM" + Date.now(),
        name: name,
        phone: phone,
        address: address,
        method: method,
        items: [...cart],
        total: total,
        date: new Date().toLocaleString(),
        status: "Order Confirmed"
    };

    orders.unshift(order);

    localStorage.setItem("groceryOrders", JSON.stringify(orders));

    cart = [];
    saveCart();
    displayCart();
    displayOrders();

    document.getElementById("payment-message").textContent =
        "Your demo order has been placed successfully!";

    this.reset();

    document.getElementById("orders").scrollIntoView({
        behavior: "smooth"
    });
});

// DISPLAY ORDERS

function displayOrders() {
    const orderList = document.getElementById("order-list");

    orderList.innerHTML = "";

    if (orders.length === 0) {
        orderList.innerHTML =
            '<p class="empty-message">No orders placed yet.</p>';
        return;
    }

    orders.forEach(order => {
        const card = document.createElement("div");
        card.className = "order-card";

        const heading = document.createElement("h3");
        heading.textContent = "Order ID: " + order.id;

        const status = document.createElement("p");
        status.textContent = "Status: " + order.status;

        const date = document.createElement("p");
        date.textContent = "Date: " + order.date;

        const items = document.createElement("p");
        items.textContent = "Products: " + order.items.map(
            item => `${item.name} (${item.quantity})`
        ).join(", ");

        const total = document.createElement("p");
        total.textContent = "Total: ₹" + order.total;

        const method = document.createElement("p");
        method.textContent = "Payment: " + order.method;

        card.append(heading, status, date, items, total, method);
        orderList.appendChild(card);
    });
}

// CONTACT FORM

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("contact-status").textContent =
        "Thank you! Your message has been submitted.";

    this.reset();
});

// CLOSE POPUP WHEN CLICKING OUTSIDE

document.getElementById("product-modal").addEventListener("click", function(e) {
    if (e.target === this) {
        closeDetails();
    }
});

// INITIAL DISPLAY

displayProducts();
displayCart();
displayOrders();
