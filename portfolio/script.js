// For Home Page
const changeTextBtn = document.getElementById("changeTextBtn");
const message = document.getElementById("message");

if (changeTextBtn) {
  changeTextBtn.addEventListener("click", () => {
    message.textContent = "Thanks for visiting my portfolio!";
  });
}

// For Contact Page
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    formMessage.textContent = "Thanks for your message! I’ll get back to you soon.";
    contactForm.reset();
  });
}