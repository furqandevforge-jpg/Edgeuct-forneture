// Search Functionality

// Show all furniture cards
document.querySelectorAll(".furniture-card").forEach(function(card) {
  card.style.display = "";
});
// Furniture Search Functionality

// Furniture Search

document.getElementById("searchBtn").addEventListener("click", function(e) {
  e.preventDefault();
  
  let search = prompt("Enter furniture name:");
  
  if (search === null || search.trim() === "") {
  products.forEach(function(product) {
    product.style.display = "";
  });
  return;
}
  
  search = search.trim().toLowerCase();
  
  let products = document.querySelectorAll(".furniture-card");
  let found = 0;
  
  products.forEach(function(product) {
    let productName = product.innerText.toLowerCase();
    
    if (productName.includes(search)) {
      product.style.display = "";
      found++;
    } else {
      product.style.display = "none";
    }
  });
  
  if (found === 0) {
    alert("No furniture found!");
  }
  
  document.getElementById("furniture").scrollIntoView({
    behavior: "smooth"
  });
});
// Login Functionality

// Login Functionality

const loginBtn = document.getElementById("loginBtn");
const loginOverlay = document.getElementById("loginOverlay");
const closeLogin = document.getElementById("closeLogin");

loginBtn.addEventListener("click", function(e) {
  e.preventDefault();
  loginOverlay.style.display = "flex";
});

closeLogin.addEventListener("click", function() {
  loginOverlay.style.display = "none";
});

loginOverlay.addEventListener("click", function(e) {
  if (e.target === loginOverlay) {
    loginOverlay.style.display = "none";
  }
});
// Buy Now Functionality

document.querySelectorAll(".buy-btn").forEach(function(button) {
  
  button.addEventListener("click", function(e) {
    e.preventDefault();
    
    let card = button.closest(".furniture-card");
    let productName = card.querySelector("h5").innerText;
    
    alert("Thank you! You selected: " + productName);
  });
  
});
// Contact Form Functionality
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    document.getElementById("contactMessage").innerText =
      "Thank you! Your message has been submitted successfully.";
    
    contactForm.reset();
  });
}
// Newsletter Functionality
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    document.getElementById("newsletterMessage").innerText =
      "Thank you for subscribing!";
    
    newsletterForm.reset();
  });
}
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {
  if (window.scrollY > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});