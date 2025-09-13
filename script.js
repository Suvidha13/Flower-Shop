// Cart functionality
let cart = [];
const cartCount = document.getElementById("cart-count");
const cartItemsDiv = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const billDiv = document.getElementById("bill");
const cartSection = document.getElementById("cart");

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartDisplay();
}

function updateCartDisplay() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

  cartItemsDiv.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span>${item.name} x ${item.qty}</span>
      <span>₹${item.price * item.qty}</span>
      <button onclick="removeItem('${item.name}')">❌</button>
    `;
    cartItemsDiv.appendChild(div);
  });

  totalEl.textContent = `Total: ₹${total}`;
}

function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartDisplay();
}

function showCart() {
  cartSection.classList.toggle("hidden");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let billHTML = "<h4>Bill Summary</h4><ul>";
  let total = 0;

  cart.forEach(item => {
    billHTML += `<li>${item.name} x ${item.qty} = ₹${item.price * item.qty}</li>`;
    total += item.price * item.qty;
  });

  billHTML += `</ul><h4>Total: ₹${total}</h4>`;
  billDiv.innerHTML = billHTML;
  billDiv.classList.remove("hidden");
}

// Review functionality
const reviewForm = document.getElementById("review-form");
const reviewList = document.getElementById("review-list");

reviewForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("reviewer-name").value;
  const message = document.getElementById("review-message").value;
  const rating = document.querySelector('input[name="rating"]:checked')?.value || 0;

  const reviewDiv = document.createElement("div");
  reviewDiv.className = "review-card";
  reviewDiv.innerHTML = `
    <p>"${message}" – ${name} <br>Rating: ${'★'.repeat(rating)}${'☆'.repeat(5-rating)}</p>
  `;

  reviewList.appendChild(reviewDiv);
  reviewForm.reset();
});

// Optional: Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
