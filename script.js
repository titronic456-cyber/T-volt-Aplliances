const SELLER_EMAIL = "titronic456@gmail.com";
const USD_TO_KSH_RATE = 129;

function createProductImage(bgStart, bgEnd, svgContent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#bg)"/>
      ${svgContent}
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const ICONS = {
  standingCooker: createProductImage("#e2e8f0", "#cbd5e1", `
    <rect x="135" y="35" width="130" height="190" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="4"/>
    <rect x="135" y="35" width="130" height="26" rx="4" fill="#1e293b"/>
    <circle cx="158" cy="48" r="5" fill="#94a3b8"/>
    <circle cx="178" cy="48" r="5" fill="#94a3b8"/>
    <circle cx="222" cy="48" r="5" fill="#94a3b8"/>
    <circle cx="242" cy="48" r="5" fill="#f97316"/>
    <rect x="150" y="75" width="100" height="85" rx="6" fill="#0f172a" stroke="#475569" stroke-width="3"/>
    <line x1="158" y1="88" x2="242" y2="88" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <rect x="150" y="172" width="100" height="38" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
  `),
  tabletopCooker: createProductImage("#e0f2fe", "#bae6fd", `
    <rect x="75" y="130" width="250" height="55" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="4"/>
    <rect x="105" y="116" width="75" height="14" rx="4" fill="#1e293b"/>
    <rect x="220" y="116" width="75" height="14" rx="4" fill="#1e293b"/>
    <path d="M125 112 Q142 94 160 112" fill="none" stroke="#3b82f6" stroke-width="4"/>
    <path d="M240 112 Q257 94 275 112" fill="none" stroke="#3b82f6" stroke-width="4"/>
    <circle cx="142" cy="158" r="10" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
    <circle cx="258" cy="158" r="10" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
  `),
  fridge: createProductImage("#eef2ff", "#c7d2fe", `
    <rect x="145" y="25" width="110" height="210" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="4"/>
    <line x1="145" y1="95" x2="255" y2="95" stroke="#334155" stroke-width="4"/>
    <line x1="162" y1="48" x2="162" y2="80" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
    <line x1="162" y1="112" x2="162" y2="165" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
    <rect x="215" y="50" width="22" height="28" rx="3" fill="#0f172a"/>
  `),
  microwave: createProductImage("#f1f5f9", "#cbd5e1", `
    <rect x="85" y="70" width="230" height="125" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="4"/>
    <rect x="102" y="86" width="145" height="92" rx="6" fill="#0f172a" stroke="#475569" stroke-width="3"/>
    <rect x="262" y="88" width="38" height="22" rx="3" fill="#22c55e"/>
    <circle cx="281" cy="135" r="11" fill="#94a3b8"/>
    <circle cx="281" cy="165" r="11" fill="#94a3b8"/>
  `),
  kettle: createProductImage("#fef3c7", "#fde68a", `
    <path d="M145 85 L235 85 L250 190 L130 190 Z" fill="#f8fafc" stroke="#334155" stroke-width="4"/>
    <path d="M238 100 C275 100, 275 165, 246 165" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
    <path d="M145 105 L120 115 L142 130" fill="#f8fafc" stroke="#334155" stroke-width="4"/>
    <rect x="125" y="190" width="130" height="14" rx="4" fill="#1e293b"/>
    <rect x="155" y="73" width="70" height="12" rx="4" fill="#1e293b"/>
  `),
  blender: createProductImage("#dcfce7", "#bbf7d0", `
    <polygon points="155,48 245,48 232,148 168,148" fill="#ffffff" fill-opacity="0.85" stroke="#334155" stroke-width="4"/>
    <rect x="150" y="38" width="100" height="12" rx="5" fill="#1e293b"/>
    <path d="M242 65 C270 65, 270 125, 236 125" fill="none" stroke="#334155" stroke-width="6"/>
    <rect x="158" y="148" width="84" height="68" rx="10" fill="#0f172a"/>
    <circle cx="200" cy="182" r="14" fill="#38bdf8"/>
  `),
  instantShower: createProductImage("#e0f2fe", "#7dd3fc", `
    <rect x="115" y="45" width="95" height="145" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="4"/>
    <circle cx="162" cy="115" r="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>
    <line x1="162" y1="115" x2="176" y2="101" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
    <circle cx="162" cy="162" r="7" fill="#22c55e"/>
    <path d="M210 165 C255 165, 265 95, 285 85" fill="none" stroke="#64748b" stroke-width="6"/>
    <ellipse cx="292" cy="80" rx="18" ry="10" transform="rotate(-30 292 80)" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
    <line x1="285" y1="98" x2="275" y2="122" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="4 4"/>
    <line x1="298" y1="102" x2="288" y2="126" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="4 4"/>
  `),
  storageHeater: createProductImage("#ffedd5", "#fed7aa", `
    <rect x="145" y="30" width="110" height="175" rx="45" fill="#ffffff" stroke="#334155" stroke-width="4"/>
    <circle cx="200" cy="145" r="20" fill="#f8fafc" stroke="#ea580c" stroke-width="4"/>
    <path d="M188 148 A14 14 0 0 1 212 148" fill="none" stroke="#ea580c" stroke-width="3"/>
    <line x1="180" y1="205" x2="180" y2="232" stroke="#ef4444" stroke-width="6"/>
    <line x1="220" y1="205" x2="220" y2="232" stroke="#3b82f6" stroke-width="6"/>
  `),
  ledBulb: createProductImage("#fef9c3", "#fde047", `
    <circle cx="200" cy="100" r="56" fill="#ffffff" stroke="#eab308" stroke-width="5"/>
    <path d="M168 142 L232 142 L222 175 L178 175 Z" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>
    <rect x="180" y="175" width="40" height="32" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="3"/>
    <line x1="180" y1="186" x2="220" y2="186" stroke="#334155" stroke-width="3"/>
    <line x1="180" y1="196" x2="220" y2="196" stroke="#334155" stroke-width="3"/>
  `),
  emergencyBulb: createProductImage("#dbeafe", "#93c5fd", `
    <circle cx="200" cy="100" r="56" fill="#fef08a" stroke="#f59e0b" stroke-width="5"/>
    <polygon points="204,70 184,104 200,104 194,132 218,96 202,96" fill="#f59e0b"/>
    <rect x="180" y="175" width="40" height="32" rx="4" fill="#64748b" stroke="#1e293b" stroke-width="3"/>
    <path d="M168 142 L232 142 L222 175 L178 175 Z" fill="#ffffff" stroke="#64748b" stroke-width="3"/>
  `),
  extensionSocket: createProductImage("#f1f5f9", "#cbd5e1", `
    <rect x="55" y="95" width="290" height="72" rx="12" fill="#ffffff" stroke="#334155" stroke-width="4"/>
    <rect x="75" y="114" width="38" height="34" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <rect x="128" y="114" width="38" height="34" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <rect x="181" y="114" width="38" height="34" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <rect x="234" y="114" width="38" height="34" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
    <rect x="290" y="116" width="14" height="30" rx="2" fill="#3b82f6"/>
    <rect x="315" y="118" width="16" height="26" rx="3" fill="#ef4444"/>
  `),
  smartPlug: createProductImage("#ecfeff", "#a5f3fc", `
    <rect x="135" y="55" width="130" height="150" rx="22" fill="#ffffff" stroke="#0891b2" stroke-width="4"/>
    <rect x="193" y="88" width="14" height="24" rx="2" fill="#1e293b"/>
    <rect x="172" y="128" width="22" height="12" rx="2" fill="#1e293b"/>
    <rect x="206" y="128" width="22" height="12" rx="2" fill="#1e293b"/>
    <circle cx="200" cy="172" r="9" fill="#06b6d4"/>
  `),
  mouse: createProductImage("#ede9fe", "#ddd6fe", `
    <rect x="155" y="45" width="90" height="165" rx="45" fill="#1e293b" stroke="#0f172a" stroke-width="4"/>
    <line x1="155" y1="112" x2="245" y2="112" stroke="#475569" stroke-width="3"/>
    <line x1="200" y1="45" x2="200" y2="112" stroke="#475569" stroke-width="3"/>
    <rect x="194" y="68" width="12" height="26" rx="6" fill="#38bdf8"/>
  `),
  steamIron: createProductImage("#fce7f3", "#fbcfe8", `
    <path d="M90 175 L305 175 C305 145, 250 115, 175 115 L120 115 Z" fill="#ffffff" stroke="#334155" stroke-width="4"/>
    <path d="M125 115 L145 82 L245 82 L265 122" fill="none" stroke="#db2777" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="88" y="175" width="220" height="10" rx="4" fill="#94a3b8"/>
  `),
  standFan: createProductImage("#e0f2fe", "#bae6fd", `
    <circle cx="200" cy="95" r="62" fill="#ffffff" fill-opacity="0.7" stroke="#334155" stroke-width="4"/>
    <circle cx="200" cy="95" r="16" fill="#0284c7"/>
    <ellipse cx="200" cy="62" rx="11" ry="22" fill="#38bdf8"/>
    <ellipse cx="171" cy="112" rx="22" ry="11" transform="rotate(-30 171 112)" fill="#38bdf8"/>
    <ellipse cx="229" cy="112" rx="22" ry="11" transform="rotate(30 229 112)" fill="#38bdf8"/>
    <line x1="200" y1="157" x2="200" y2="225" stroke="#334155" stroke-width="8"/>
    <ellipse cx="200" cy="228" rx="52" ry="10" fill="#1e293b"/>
  `),
  washingMachine: createProductImage("#f1f5f9", "#e2e8f0", `
    <rect x="130" y="35" width="140" height="190" rx="10" fill="#ffffff" stroke="#334155" stroke-width="4"/>
    <line x1="130" y1="72" x2="270" y2="72" stroke="#cbd5e1" stroke-width="3"/>
    <rect x="145" y="47" width="42" height="14" rx="3" fill="#e2e8f0"/>
    <circle cx="242" cy="54" r="8" fill="#0f62fe"/>
    <circle cx="200" cy="145" r="46" fill="#e0f2fe" stroke="#475569" stroke-width="8"/>
    <circle cx="200" cy="145" r="32" fill="#38bdf8" fill-opacity="0.45"/>
  `)
};

const PRODUCTS = [
 {
    id: "cooker-4burner",
    category: "kitchen",
    name: "4-Burner Standing Gas & Electric Cooker with Oven",
    price: 340.00,
    description: "3 gas burners + 1 electric hotplate, auto-ignition, and spacious electric grill oven.",
    image: ICONS.standingCooker
  },
  {
    id: "tabletop-cooker",
    category: "kitchen",
    name: "Double-Burner Stainless Steel Gas Cooker",
    price: 48.00,
    description: "Heavy-duty cast iron pan supports with automatic piezo ignition.",
    image: ICONS.tabletopCooker
  },
  {
    id: "fridge-240l",
    category: "kitchen",
    name: "FrostFree Double-Door Refrigerator (240L)",
    price: 420.00,
    description: "Energy-efficient inverter cooling with spill-proof glass shelves.",
    image: ICONS.fridge
  },
  {
    id: "microwave-28l",
    category: "kitchen",
    name: "Digital Convection Microwave Oven (28L)",
    price: 135.00,
    description: "Auto-cook menus, grill function, and child-safe lock.",
    image: ICONS.microwave
  },
  {
    id: "electric-kettle-17l",
    category: "kitchen",
    name: "Cordless Stainless Steel Electric Kettle (1.7L)",
    price: 24.00,
    description: "Fast 2200W boil with automatic shut-off and boil-dry protection.",
    image: ICONS.kettle
  },
  {
    id: "blender-2in1",
    category: "kitchen",
    name: "Heavy-Duty 2-in-1 Blender & Grinder (1.5L)",
    price: 38.00,
    description: "500W copper motor with unbreakable jar and dry mill attachment.",
    image: ICONS.blender
  },

  // Water Heaters
  {
    id: "instant-shower-heater",
    category: "water-heating",
    name: "Instant Electric Shower Water Heater (5.5kW)",
    price: 65.00,
    description: "Built-in ELCB earth-leakage protection, adjustable temperature dial, and shower head kit.",
    image: ICONS.instantShower
  },
  {
    id: "storage-water-heater-50l",
    category: "water-heating",
    name: "Wall-Mounted Storage Water Heater (50 Litres)",
    price: 165.00,
    description: "Enamel-coated inner tank with thick thermal insulation and safety pressure valve.",
    image: ICONS.storageHeater
  },
 {
    id: "led-bulbs-pack",
    category: "lighting-power",
    name: "12W Daylight LED Bulbs (Pack of 4 — B22/E27)",
    price: 15.00,
    description: "6500K cool white energy-saving bulbs with 15,000-hour lifespan.",
    image: ICONS.ledBulb
  },
  {
    id: "rechargeable-led-bulb",
    category: "lighting-power",
    name: "15W Emergency Rechargeable LED Bulb (2-Pack)",
    price: 5.00,
    description: "Stays on for up to 4 hours during power outages; charges automatically in normal sockets.",
    image: ICONS.emergencyBulb
  },
  {
    id: "surge-extension-socket",
    category: "lighting-power",
    name: "6-Way Surge-Protected Extension Socket + 3 USB Ports",
    price: 12.00,
    description: "3-meter heavy-duty copper cable with individual switches and overload breaker.",
    image: ICONS.extensionSocket
  },
  {
    id: "smart-wifi-socket",
    category: "lighting-power",
    name: "Smart Wi-Fi Wall Plug Socket (13A / 16A)",
    price: 8.00,
    description: "Control appliances from your phone, set timers, and monitor energy usage.",
    image: ICONS.smartPlug
  },
 {
    id: "wireless-mouse",
    category: "accessories",
    name: "Ergonomic 2.4GHz Wireless Optical Mouse",
    price: 12.00,
    description: "Silent-click buttons, adjustable 1600 DPI, and USB nano receiver.",
    image: ICONS.mouse
  },
  {
    id: "steam-iron-2200w",
    category: "accessories",
    name: "Ceramic Soleplate Steam Iron (2200W)",
    price: 26.00,
    description: "Anti-drip system, vertical steam burst, and self-cleaning function.",
    image: ICONS.steamIron
  },
  {
    id: "stand-fan-16",
    category: "accessories",
    name: "16-Inch 3-Speed Oscillating Stand Fan",
    price: 35.00,
    description: "Quiet copper motor, adjustable height, and wide-angle oscillation.",
    image: ICONS.standFan
  },
  {
    id: "washer-8kg",
    category: "accessories",
    name: "Front-Load Smart Washing Machine (8kg)",
    price: 490.00,
    description: "1200 RPM spin cycle with quick-wash and steam hygiene modes.",
    image: ICONS.washingMachine
  }
];

const productGrid = document.getElementById("product-grid");
const productSelect = document.getElementById("product-select");
const quantityInput = document.getElementById("quantity-input");
const orderSummary = document.getElementById("order-summary");
const orderForm = document.getElementById("order-form");
const filterContainer = document.getElementById("category-filters");

function toKsh(usdAmount) {
  return Math.round(usdAmount * USD_TO_KSH_RATE);
}

function formatKsh(usdAmount) {
  return `KSh ${toKsh(usdAmount).toLocaleString("en-KE")}`;
}

function formatUsd(usdAmount) {
  return `$${usdAmount.toFixed(2)}`;
}

function formatBothPrices(usdAmount) {
  return `${formatKsh(usdAmount)} (${formatUsd(usdAmount)})`;
}

function populateOrderDropdown() {
  productSelect.innerHTML = "";
  PRODUCTS.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = `${product.name} — ${formatBothPrices(product.price)}`;
    productSelect.appendChild(option);
  });
}

function renderProducts(category = "all") {
  productGrid.innerHTML = "";

  const filtered =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === category);

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-body">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-price">${formatBothPrices(product.price)}</div>
        <button type="button" class="btn btn-outline" data-product-id="${product.id}">
          Order This Item
        </button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function updateSummary() {
  const selected = PRODUCTS.find((p) => p.id === productSelect.value) || PRODUCTS[0];
  const qty = Math.max(1, parseInt(quantityInput.value, 10) || 1);
  const totalUsd = selected.price * qty;

  orderSummary.innerHTML = `
    Ordering <strong>${qty} × ${selected.name}</strong> — Estimated Total: <strong>${formatBothPrices(totalUsd)}</strong>
  `;
}

if (filterContainer) {
  filterContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    filterContainer.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
}

productGrid.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-product-id]");
  if (!btn) return;

  productSelect.value = btn.dataset.productId;
  updateSummary();
  document.getElementById("order-section").scrollIntoView({ behavior: "smooth" });
});

productSelect.addEventListener("change", updateSummary);
quantityInput.addEventListener("input", updateSummary);

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const product = PRODUCTS.find((p) => p.id === productSelect.value) || PRODUCTS[0];
  const qty = Math.max(1, parseInt(quantityInput.value, 10) || 1);
  const totalUsd = product.price * qty;

  const buyerName = document.getElementById("buyer-name").value.trim();
  const buyerEmail = document.getElementById("buyer-email").value.trim();
  const buyerLocation = document.getElementById("buyer-phone").value.trim();
  const notes = document.getElementById("order-notes").value.trim() || "None";

  const subject = `New Appliance Order: ${qty}x ${product.name} (${buyerName})`;
  const body = [
    "Hello Seller, I would like to place the following order:",
    "",
    `Product: ${product.name}`,
    `Unit Price: ${formatBothPrices(product.price)}`,
    `Quantity: ${qty}`,
    `Estimated Total: ${formatBothPrices(totalUsd)}`,
    "",
    "Buyer Details:",
    `Name: ${buyerName}`,
    `Email: ${buyerEmail}`,
    `Phone / Delivery Location: ${buyerLocation}`,
    `Notes: ${notes}`
  ].join("\n");

  const mailtoLink = `mailto:${encodeURIComponent(SELLER_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoLink;
});

populateOrderDropdown();
renderProducts();
updateSummary();