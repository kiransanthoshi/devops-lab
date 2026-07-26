// ================================
// FoodVerse - script.js
// ================================

// ---------- Register ----------
function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    let user = {
        name,
        email,
        phone,
        address,
        password
    };

    localStorage.setItem("foodverseUser", JSON.stringify(user));

    alert("Registration Successful!");
    window.location.href = "index.html";
}

// ---------- Login ----------
function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("foodverseUser"));

    if (!user) {
        alert("Please register first!");
        window.location.href = "register.html";
        return;
    }

    if (email === user.email && password === user.password) {
        alert("Login Successful!");
        window.location.href = "home.html";
    } else {
        alert("Invalid Email or Password!");
    }
}

// ---------- Home ----------
function loadHome() {
    let user = JSON.parse(localStorage.getItem("foodverseUser"));

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    let welcome = document.getElementById("welcome");

    if (welcome) {
        welcome.innerHTML = "Welcome, " + user.name + " 👋";
    }
}

// ---------- Add To Cart ----------
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart successfully!");
}

// ---------- Display Cart ----------
function displayCart() {

    let body = document.getElementById("cartBody");

    if (!body) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    body.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        total += item.price;

        body.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("total").innerHTML = "₹" + total;
}

// ---------- Remove Item ----------
function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// ---------- Clear Cart ----------
function clearCart() {

    localStorage.removeItem("cart");

    displayCart();

    alert("Cart Cleared Successfully!");
}

// ---------- Checkout ----------
function checkout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    displayCart();
}

// ---------- Profile ----------
function loadProfile() {

    let user = JSON.parse(localStorage.getItem("foodverseUser"));

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("name").innerHTML = user.name;
    document.getElementById("email").innerHTML = user.email;
    document.getElementById("phone").innerHTML = user.phone;
    document.getElementById("address").innerHTML = user.address;
}

// ---------- Edit Profile ----------
function editProfile() {

    let user = JSON.parse(localStorage.getItem("foodverseUser"));

    let newName = prompt("Enter New Name", user.name);
    let newPhone = prompt("Enter New Phone", user.phone);
    let newAddress = prompt("Enter New Address", user.address);

    if (newName) user.name = newName;
    if (newPhone) user.phone = newPhone;
    if (newAddress) user.address = newAddress;

    localStorage.setItem("foodverseUser", JSON.stringify(user));

    location.reload();
}

// ---------- Logout ----------
function logout() {

    alert("Logged Out Successfully!");

    window.location.href = "index.html";
}