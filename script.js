// Contact form simulation

const form = document.getElementById("contactForm");

const msg = document.getElementById("msg");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  msg.innerText = "✅ Your message has been sent!";

  msg.style.color = "lightgreen";

  form.reset();

});