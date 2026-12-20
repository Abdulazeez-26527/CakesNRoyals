const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

setInterval(() => {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}, 4000);


window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) loader.classList.add('hidden');
});


document.querySelectorAll('a').forEach(link => {
  const href = link.getAttribute('href');

  if (href && href.endsWith('.html')) {
    link.addEventListener('click', (e) => {
      const loader = document.getElementById('page-loader');
      if (loader) {
        loader.classList.remove('hidden');
      }
    });
  }
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const orderOverlay = document.getElementById('orderOverlay');
const orderForm = document.getElementById('orderForm');

// Open the popup from any Order Now button
document.querySelectorAll('.open-order').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    orderOverlay.classList.add('open');
  });
});

// Close with the X button or by clicking outside the form
document.getElementById('orderClose').addEventListener('click', () => {
  orderOverlay.classList.remove('open');
});
orderOverlay.addEventListener('click', (e) => {
  if (e.target === orderOverlay) orderOverlay.classList.remove('open');
});


orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const get = (id) => document.getElementById(id).value.trim();

  const lines = [
    "Hi Cakes and Royals Patisserie, I'd like to place an order:",
    "",
    "Name: " + get('name'),
    "Item: " + get('type'),
    "Flavour: " + (get('flavour') || "Not sure yet"),
    "Size/Layers: " + (get('size') || "Not sure yet"),
    "Date needed: " + get('date'),
    "Delivery/Pickup: " + get('delivery'),
    "Notes: " + (get('notes') || "None")
  ];

  window.open("https://wa.me/2348119994558?text=" + encodeURIComponent(lines.join("\n")), "_blank");
  orderOverlay.classList.remove('open');
});
