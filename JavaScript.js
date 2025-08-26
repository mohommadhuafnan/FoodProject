// DOM Elements
const themeToggle = document.getElementById("themeToggle");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
const mobileNavClose = document.getElementById("mobileNavClose");
const cartIcon = document.getElementById("cartIcon");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.querySelector(".cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
const datetimeElement = document.getElementById("datetime");

// Cart array to store items
let cart = [];

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener("click", () => {
  mobileNav.classList.add("open");
});

mobileNavClose.addEventListener("click", () => {
  mobileNav.classList.remove("open");
});

// Cart Toggle
cartIcon.addEventListener("click", () => {
  cartModal.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartModal.classList.remove("open");
});

// Add to Cart Functionality
addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.getAttribute("data-id");
    const name = button.getAttribute("data-name");
    const price = parseFloat(button.getAttribute("data-price"));
    const image = button.getAttribute("data-image");

    // Check if item already exists in cart
    const existingItem = cart.find((item) => item.id === id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id,
        name,
        price,
        image,
        quantity: 1,
      });
    }

    updateCart();

    // Show confirmation
    button.innerHTML = "Added!";
    setTimeout(() => {
      button.innerHTML = "Add to Cart";
    }, 1500);
  });
});

// Update Cart Function
function updateCart() {
  // Clear cart items
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  // Add items to cart
  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    count += item.quantity;

    const cartItemElement = document.createElement("div");
    cartItemElement.classList.add("cart-item");
    cartItemElement.innerHTML = `
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(
                          2
                        )} x ${item.quantity}</div>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                `;

    cartItems.appendChild(cartItemElement);

    // Add event listener to remove button
    const removeButton = cartItemElement.querySelector(".cart-item-remove");
    removeButton.addEventListener("click", () => {
      removeFromCart(item.id);
    });
  });

  // Update total and count
  cartTotal.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = count;
}

// Remove from Cart Function
function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCart();
}

// Scroll Animation
function checkScroll() {
  const elements = document.querySelectorAll(".animate");

  elements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (elementPosition < screenPosition) {
      element.classList.add("animated");
    }
  });
}

window.addEventListener("scroll", checkScroll);
// Initial check
checkScroll();

// Date and Time
function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  datetimeElement.textContent = now.toLocaleDateString("en-US", options);
}

setInterval(updateDateTime, 1000);
updateDateTime();

// Newsletter Form Submission
const newsletterForm = document.querySelector(".newsletter-form");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = newsletterForm.querySelector("input").value;
  alert(
    `Thank you for subscribing with ${email}! You'll receive our weekly recipes soon.`
  );
  newsletterForm.reset();
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  // Validate first name
  const firstName = document.getElementById("firstName");
  const firstNameError = document.getElementById("firstNameError");
  if (!firstName.value.trim()) {
    firstNameError.style.display = "block";
    isValid = false;
  } else {
    firstNameError.style.display = "none";
  }

  // Validate last name
  const lastName = document.getElementById("lastName");
  const lastNameError = document.getElementById("lastNameError");
  if (!lastName.value.trim()) {
    lastNameError.style.display = "block";
    isValid = false;
  } else {
    lastNameError.style.display = "none";
  }

  // Validate email
  const email = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)) {
    emailError.style.display = "block";
    isValid = false;
  } else {
    emailError.style.display = "none";
  }

  // Validate phone
  const phone = document.getElementById("phone");
  const phoneError = document.getElementById("phoneError");
  const phonePattern = /^[\+]?[1-9][\d]{0,15}$/;
  if (!phonePattern.test(phone.value.replace(/[\s\-\(\)]/g, ""))) {
    phoneError.style.display = "block";
    isValid = false;
  } else {
    phoneError.style.display = "none";
  }

  // Validate subject
  const subject = document.getElementById("subject");
  const subjectError = document.getElementById("subjectError");
  if (!subject.value) {
    subjectError.style.display = "block";
    isValid = false;
  } else {
    subjectError.style.display = "none";
  }

  // Validate message
  const message = document.getElementById("message");
  const messageError = document.getElementById("messageError");
  if (!message.value.trim()) {
    messageError.style.display = "block";
    isValid = false;
  } else {
    messageError.style.display = "none";
  }

  if (isValid) {
    alert("Form submitted successfully!");
    this.reset();
  }
});
