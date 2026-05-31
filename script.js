/* ===== Cappy Fidgets — interactivity ===== */

// Product catalog — edit these to change your store
const products = [
  {
    name: "The Clicker",
    feel: "Clicky",
    desc: "A crisp blue-style switch with a sharp click and bump. The classic satisfying clack.",
    price: 12,
    tag: "Bestseller",
    capColor: "linear-gradient(160deg,#9a7bff,#6c4cf1)",
    artBg: "radial-gradient(circle at 50% 35%, #2a2150, #15162c)",
  },
  {
    name: "The Bumper",
    feel: "Tactile",
    desc: "A brown-style switch with a smooth tactile bump and no loud click. Great for shared spaces.",
    price: 12,
    tag: "Quiet pick",
    capColor: "linear-gradient(160deg,#ffb27a,#ff7ac6)",
    artBg: "radial-gradient(circle at 50% 35%, #3a2140, #15162c)",
  },
  {
    name: "The Glider",
    feel: "Linear",
    desc: "A red-style switch that's silky smooth top to bottom. The quietest, buttery fidget.",
    price: 12,
    tag: "Smoothest",
    capColor: "linear-gradient(160deg,#4cd6c4,#2f9fb3)",
    artBg: "radial-gradient(circle at 50% 35%, #15302e, #15162c)",
  },
  {
    name: "The Heavy",
    feel: "Tactile",
    desc: "A weighty switch with a deep, pronounced bump for fidgeters who like resistance.",
    price: 14,
    tag: "Big thock",
    capColor: "linear-gradient(160deg,#ff7ac6,#b32f86)",
    artBg: "radial-gradient(circle at 50% 35%, #2e1530, #15162c)",
  },
  {
    name: "The Mini Twin",
    feel: "Mixed",
    desc: "Two switches, one case — pair a clicky and a linear for the best of both worlds.",
    price: 18,
    tag: "Duo",
    capColor: "linear-gradient(160deg,#9a7bff,#4cd6c4)",
    artBg: "radial-gradient(circle at 50% 35%, #1d2350, #15162c)",
  },
  {
    name: "Build Your Own",
    feel: "Custom",
    desc: "Choose your switch, case color, and keycap legend. Tell us your dream combo at checkout.",
    price: 15,
    tag: "Custom",
    capColor: "linear-gradient(160deg,#f4f4ff,#b6b8d6)",
    artBg: "radial-gradient(circle at 50% 35%, #232544, #15162c)",
  },
];

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = products
    .map(
      (p) => `
      <article class="card">
        <div class="card-art" style="background:${p.artBg}">
          <span class="tag">${p.tag}</span>
          <div class="card-cap" style="background:${p.capColor}"></div>
        </div>
        <div class="card-body">
          <span class="card-feel">${p.feel}</span>
          <h3>${p.name}</h3>
          <p class="card-desc">${p.desc}</p>
          <div class="card-foot">
            <span class="price">$${p.price}</span>
            <a href="#contact" class="btn btn-primary">Order</a>
          </div>
        </div>
      </article>`
    )
    .join("");
}

// Mobile nav toggle
function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// Footer year
function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  setupNav();
  setYear();
});
