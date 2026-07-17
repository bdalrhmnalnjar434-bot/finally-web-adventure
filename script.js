let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");
let productQuantity = document.getElementById("productQuantity");
let saveBtn = document.getElementById("saveBtn");
let message = document.getElementById("message");
let productList = document.getElementById("productList");
let productCount = document.getElementById("productCount");

let products = [];

let savedProducts = localStorage.getItem("products");

if (savedProducts !== null) {
    products = JSON.parse(savedProducts);
}

function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

function displayProducts() {

    productList.innerHTML = "";

    productCount.textContent = products.length;

    products.forEach(function(product, index) {

        productList.innerHTML += `
            <div class="product-card">

                <h3>${product.name}</h3>

                <p>Price: ${product.price}</p>

                <p>Quantity: ${product.quantity}</p>

                <div class="product-buttons">

                    <button onclick="editProduct(${index})">
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteProduct(${index})"
                    >
                        Delete
                    </button>

                </div>

            </div>
        `;
    });

    if (products.length > 0) {

        productList.innerHTML += `
            <button
                class="delete-all-btn"
                onclick="deleteAllProducts()"
            >
                Delete All Products
            </button>
        `;
    }
}

saveBtn.addEventListener("click", function() {

    let name = productName.value.trim();

    let price = productPrice.value;

    let quantity = productQuantity.value;

    if (name === "" || price === "" || quantity === "") {

        message.textContent = "Please fill in all fields";

        return;
    }

    if (Number(price) < 0) {

        message.textContent = "Price cannot be less than 0";

        return;
    }

    if (Number(quantity) <= 0) {

        message.textContent = "Quantity must be greater than 0";

        return;
    }

    let product = {

        name: name,

        price: price,

        quantity: quantity
    };

    products.unshift(product);

    saveProducts();

    displayProducts();

    productName.value = "";

    productPrice.value = "";

    productQuantity.value = "";

    message.textContent = "Product Added Successfully";
});

function editProduct(index) {

    let card = productList.children[index];

    card.innerHTML = `

        <input
            type="text"
            value="${products[index].name}"
            id="editName${index}"
        >

        <input
            type="number"
            value="${products[index].price}"
            id="editPrice${index}"
        >

        <input
            type="number"
            value="${products[index].quantity}"
            id="editQuantity${index}"
        >

        <div class="product-buttons">

            <button
                id="updateBtn${index}"
                onclick="updateProduct(${index})"
            >
                Update
            </button>

            <button
                class="delete-btn"
                onclick="deleteProduct(${index})"
            >
                Delete
            </button>

        </div>
    `;
}

function updateProduct(index) {

    let name =
        document.getElementById(`editName${index}`).value.trim();

    let price =
        document.getElementById(`editPrice${index}`).value;

    let quantity =
        document.getElementById(`editQuantity${index}`).value;

    if (name === "" || price === "" || quantity === "") {

        message.textContent = "Please fill in all fields";

        return;
    }

    if (Number(price) < 0) {

        message.textContent = "Price cannot be less than 0";

        return;
    }

    if (Number(quantity) <= 0) {

        message.textContent = "Quantity must be greater than 0";

        return;
    }

    products[index].name = name;

    products[index].price = price;

    products[index].quantity = quantity;

    saveProducts();

    displayProducts();

    message.textContent = "Product Updated Successfully";
}

function deleteProduct(index) {

    products.splice(index, 1);

    saveProducts();

    displayProducts();

    message.textContent = "Product Deleted Successfully";
}

function deleteAllProducts() {

    let confirmDelete = confirm(
        "Are you sure you want to delete all products?"
    );

    if (confirmDelete) {

        products = [];

        saveProducts();

        displayProducts();

        message.textContent = "All Products Deleted Successfully";
    }
}

document.addEventListener("keydown", function(event) {

    if (event.key !== "Enter") {
        return;
    }

    let currentElement = document.activeElement;

    if (currentElement === productName) {

        event.preventDefault();

        productPrice.focus();
    }

    else if (currentElement === productPrice) {

        event.preventDefault();

        productQuantity.focus();
    }

    else if (currentElement === productQuantity) {

        event.preventDefault();

        saveBtn.focus();
    }

    else if (currentElement.id.startsWith("editName")) {

        event.preventDefault();

        let index = currentElement.id.replace("editName", "");

        document
            .getElementById(`editPrice${index}`)
            .focus();
    }

    else if (currentElement.id.startsWith("editPrice")) {

        event.preventDefault();

        let index = currentElement.id.replace("editPrice", "");

        document
            .getElementById(`editQuantity${index}`)
            .focus();
    }

    else if (currentElement.id.startsWith("editQuantity")) {

        event.preventDefault();

        let index = currentElement.id.replace("editQuantity", "");

        document
            .getElementById(`updateBtn${index}`)
            .focus();
    }

    else if (currentElement.id.startsWith("updateBtn")) {

        event.preventDefault();

        currentElement.click();
    }
});

displayProducts();