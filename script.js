/* ===== Cappy Fidgets — interactivity ===== */

// Product catalog — every fidget is 4 keys for $6.
// `shape` is a list of [col, row] key positions on a small grid.
const products = [
  {
    name: "The Line",
    feel: "4 keys in a row",
    desc: "Four switches in a straight line. Run your fingers down them like a tiny piano.",
    price: 6,
    tag: "Classic",
    capColor: "linear-gradient(160deg,#9a7bff,#6c4cf1)",
    artBg: "radial-gradient(circle at 50% 35%, #2a2150, #15162c)",
    shape: [[0, 0], [1, 0], [2, 0], [3, 0]],
  },
  {
    name: "The Cube",
    feel: "2×2 block",
    desc: "A compact two-by-two square of keys. Sits perfectly under four fingertips.",
    price: 6,
    tag: "Pocket pick",
    capColor: "linear-gradient(160deg,#4cd6c4,#2f9fb3)",
    artBg: "radial-gradient(circle at 50% 35%, #15302e, #15162c)",
    shape: [[0, 0], [1, 0], [0, 1], [1, 1]],
  },
  {
    name: "The Zig",
    feel: "Offset step",
    desc: "Two keys up top, two stepped down to the right — a satisfying staircase fidget.",
    price: 6,
    tag: "Step",
    capColor: "linear-gradient(160deg,#ffb27a,#ff7ac6)",
    artBg: "radial-gradient(circle at 50% 35%, #3a2140, #15162c)",
    shape: [[0, 0], [1, 0], [1, 1], [2, 1]],
  },
  {
    name: "The Zag",
    feel: "Mirrored step",
    desc: "The Zig flipped — two keys up top to the right, two stepped down to the left.",
    price: 6,
    tag: "Mirror",
    capColor: "linear-gradient(160deg,#ff7ac6,#b32f86)",
    artBg: "radial-gradient(circle at 50% 35%, #2e1530, #15162c)",
    shape: [[1, 0], [2, 0], [0, 1], [1, 1]],
  },
  {
    name: "The Hook",
    feel: "L shape",
    desc: "Three keys down, one out — an L-shaped fidget that nestles into your palm.",
    price: 6,
    tag: "L",
    capColor: "linear-gradient(160deg,#9a7bff,#4cd6c4)",
    artBg: "radial-gradient(circle at 50% 35%, #1d2350, #15162c)",
    shape: [[0, 0], [0, 1], [0, 2], [1, 2]],
  },
  {
    name: "The Hook (Mirrored)",
    feel: "Reversed L",
    desc: "The Hook flipped into a J — three keys down with the foot kicking left.",
    price: 6,
    tag: "J",
    capColor: "linear-gradient(160deg,#f4f4ff,#b6b8d6)",
    artBg: "radial-gradient(circle at 50% 35%, #232544, #15162c)",
    shape: [[1, 0], [1, 1], [1, 2], [0, 2]],
  },
];

// Build a mini grid of keycaps from a shape's [col,row] coordinates
function renderShape(shape, capColor) {
  const cols = Math.max(...shape.map((c) => c[0])) + 1;
  const rows = Math.max(...shape.map((c) => c[1])) + 1;
  const filled = new Set(shape.map(([c, r]) => `${c},${r}`));
  let cells = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells += filled.has(`${c},${r}`)
        ? `<span class="mini-cap" style="background:${capColor}"></span>`
        : `<span class="mini-gap"></span>`;
    }
  }
  return `<div class="shape-grid" style="grid-template-columns:repeat(${cols},1fr)">${cells}</div>`;
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = products
    .map(
      (p) => `
      <article class="card">
        <div class="card-art" style="background:${p.artBg}">
          <span class="tag">${p.tag}</span>
          ${renderShape(p.shape, p.capColor)}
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
