// ---------- Helper: Cart Count in Nav ----------
function updateNavCartCount() {
    const span = document.getElementById("navCartCount");
    if (!span) return;
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    span.textContent = totalQty > 0 ? `(${totalQty})` : "";
}
updateNavCartCount();

// ---------- Registration Form Validation ----------
function validateRegistration(event) {
    const name = document.getElementById("regName").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const errorEl = document.getElementById("regError");

    // Name: alphabets only, min length 6
    const nameRegex = /^[A-Za-z ]+$/;
    if (!nameRegex.test(name) || name.length < 6) {
        errorEl.textContent = "Name should contain only alphabets and be at least 6 characters long.";
        event.preventDefault();
        return false;
    }

    // Password: min 6 characters
    if (password.length < 6) {
        errorEl.textContent = "Password should not be less than 6 characters.";
        event.preventDefault();
        return false;
    }

    // Email: basic pattern name@domain.com
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorEl.textContent = "Please enter a valid Email ID (name@domain.com).";
        event.preventDefault();
        return false;
    }

    // Phone: exactly 10 digits
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        errorEl.textContent = "Phone number should contain exactly 10 digits.";
        event.preventDefault();
        return false;
    }

    errorEl.textContent = "Registration successful! (Front-end validation only)";
    alert("Registration successful! (For full project, connect this to a database.)");
    return true;
}

// ---------- Book Data ----------
const BOOKS = [
    {
        id: 1,
        title: "XML Bible",
        author: "Winston",
        publisher: "Wiley",
        price: 40.5,
        category: "CSE",
        cover: "https://via.placeholder.com/50x70?text=XML"
    },
    {
        id: 2,
        title: "Java 2",
        author: "Watson",
        publisher: "BPB Publications",
        price: 35.5,
        category: "CSE",
        cover: "https://via.placeholder.com/50x70?text=Java"
    },
    {
        id: 3,
        title: "HTML in 24 Hours",
        author: "Sam Peter",
        publisher: "Sam Publication",
        price: 50,
        category: "ECE",
        cover: "https://via.placeholder.com/50x70?text=HTML"
    },
    {
        id: 4,
        title: "AI",
        author: "S. Russel",
        publisher: "Prentice Hall",
        price: 63,
        category: "EEE",
        cover: "https://via.placeholder.com/50x70?text=AI"
    },
    {
        id: 5,
        title: "Strength of Materials",
        author: "R.K. Rajput",
        publisher: "Laxmi Publications",
        price: 55,
        category: "CIVIL",
        cover: "https://via.placeholder.com/50x70?text=SOM"
    }
];

let currentCategory = "All";

// ---------- Catalogue Rendering ----------
function renderCatalogue() {
    updateNavCartCount();
    const tbody = document.querySelector("#catalogueTable tbody");
    if (!tbody) return;

    tbody.innerHTML = "";

    const urlParams = new URLSearchParams(window.location.search);
    const catFromUrl = urlParams.get("category");
    if (catFromUrl) currentCategory = catFromUrl;

    const filtered = BOOKS.filter(book =>
        currentCategory === "All" ? true : book.category === currentCategory
    );

    filtered.forEach(book => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td><img src="${book.cover}" alt="${book.title}"></td>
            <td>${book.title} <br><small>${book.category}</small></td>
            <td>${book.author}</td>
            <td>${book.publisher}</td>
            <td>${book.price.toFixed(2)}</td>
            <td><button class="btn-primary" onclick="addToCart(${book.id});">Add to Cart</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function filterByCategory(cat) {
    currentCategory = cat;
    renderCatalogue();
}

// ---------- Cart Logic ----------
function addToCart(bookId) {
    const book = BOOKS.find(b => b.id === bookId);
    if (!book) return;

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find(item => item.id === bookId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            price: book.price,
            quantity: 1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`"${book.title}" added to cart.`);
    updateNavCartCount();
}

function renderCart() {
    updateNavCartCount();
    const tbody = document.querySelector("#cartTable tbody");
    const totalEl = document.getElementById("cartTotal");
    if (!tbody || !totalEl) return;

    tbody.innerHTML = "";
    let total = 0;
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.forEach(item => {
        const amount = item.price * item.quantity;
        total += amount;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.title}</td>
            <td>${item.price.toFixed(2)}</td>
            <td>${item.quantity}</td>
            <td>${amount.toFixed(2)}</td>
            <td><button class="btn-secondary" onclick="removeFromCart(${item.id});">X</button></td>
        `;
        tbody.appendChild(tr);
    });

    totalEl.textContent = total.toFixed(2);
}

function removeFromCart(bookId) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart = cart.filter(item => item.id !== bookId);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function clearCart() {
    if (confirm("Clear all items from cart?")) {
        localStorage.removeItem("cart");
        renderCart();
    }
}
