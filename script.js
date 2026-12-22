/*
 * CONFIGURACIÓN EDITABLE
 * Cambia aquí los precios, el contenido del kit y el número de WhatsApp.
 */
const CONFIG = {
  kitPrice: 79.90,
  kitContents: [
    "Bloqueador FPS 50 x 200 ml",
    "Suero de rehidratación oral x 500 ml",
    "Repelente spray x 120 ml",
    "Gel de aloe vera x 200 g"
  ],
  separatePrice: 86.30,
  shipping: {
    "Santiago de Surco": { price: 5, freeFrom: 120 },
    "Barranco": { price: 8 },
    "Chorrillos": { price: 8 },
    "San Borja": { price: 8 }
  },
  whatsappNumber: "0992924966"
};

const money = value => `S/ ${value.toFixed(2)}`;

const quantitySelect = document.getElementById("quantity");
const districtSelect = document.getElementById("district");
const districtGroup = document.getElementById("district-group");
const deliveryHint = document.getElementById("delivery-hint");
const summary = document.getElementById("summary");
const formMessage = document.getElementById("form-message");
const quantityError = document.getElementById("quantity-error");

function validateQuantity() {
  const rawQuantity = quantitySelect.value.trim();
  const quantity = Number(rawQuantity);
  const isValid = rawQuantity !== "" && Number.isInteger(quantity) && quantity >= 1 && quantity <= 10;
  quantityError.hidden = isValid;
  if (!isValid) {
    quantityError.textContent = "Completa este dato";
    quantitySelect.setAttribute("aria-invalid", "true");
  } else {
    quantitySelect.removeAttribute("aria-invalid");
  }
  return isValid;
}

document.getElementById("kit-price").textContent = money(CONFIG.kitPrice);
document.getElementById("separate-price").textContent = `Por separado: ${money(CONFIG.separatePrice)}`;
document.getElementById("saving-amount").textContent =
  `Ahorras ${money(CONFIG.separatePrice - CONFIG.kitPrice)}`;

const contentsList = document.getElementById("kit-contents");
CONFIG.kitContents.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  contentsList.appendChild(li);
});

function selectedDelivery() {
  return document.querySelector('input[name="delivery"]:checked').value;
}

function updateDeliveryVisibility() {
  const isDelivery = selectedDelivery() === "delivery";
  districtGroup.hidden = !isDelivery;
  if (!isDelivery) districtSelect.value = "";
  summary.hidden = true;
  formMessage.textContent = "";
}

document.querySelectorAll('input[name="delivery"]').forEach(input => {
  input.addEventListener("change", updateDeliveryVisibility);
});

quantitySelect.addEventListener("input", () => {
  summary.hidden = true;
  formMessage.textContent = "";
  if (quantitySelect.value.trim() !== "") validateQuantity();
  else quantityError.hidden = true;
});

districtSelect.addEventListener("change", () => {
  summary.hidden = true;
  formMessage.textContent = "";
});

function calculateOrder() {
  if (!validateQuantity()) {
    summary.hidden = true;
    quantitySelect.focus();
    return null;
  }
  const quantity = Number(quantitySelect.value);
  const subtotal = quantity * CONFIG.kitPrice;
  const delivery = selectedDelivery();
  let shipping = 0;
  let deliveryDescription = "Recojo en tienda";

  if (delivery === "delivery") {
    const district = districtSelect.value;
    if (!district || !CONFIG.shipping[district]) {
      formMessage.textContent = "Selecciona tu distrito para calcular el envío.";
      districtSelect.focus();
      summary.hidden = true;
      return null;
    }

    const rule = CONFIG.shipping[district];
    shipping = rule.freeFrom && subtotal >= rule.freeFrom ? 0 : rule.price;
    deliveryDescription = `Delivery a ${district}`;
    deliveryHint.textContent = shipping === 0 && rule.freeFrom
      ? "¡Tu envío es gratis por el monto de tu pedido!"
      : `Costo de envío: ${money(shipping)}.`;
  }

  return { quantity, subtotal, shipping, total: subtotal + shipping, deliveryDescription };
}

document.getElementById("view-order").addEventListener("click", () => {
  formMessage.textContent = "";
  const order = calculateOrder();
  if (!order) return;

  document.getElementById("summary-quantity").textContent =
    `${order.quantity} ${order.quantity === 1 ? "kit" : "kits"}`;
  document.getElementById("summary-subtotal").textContent = money(order.subtotal);
  document.getElementById("summary-shipping").textContent = money(order.shipping);
  document.getElementById("summary-total").textContent = money(order.total);
  summary.hidden = false;
  summary.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.getElementById("whatsapp-order").addEventListener("click", () => {
  const order = calculateOrder();
  if (!order) {
    summary.hidden = true;
    return;
  }

  const message = `Hola Rosa, quiero pedir ${order.quantity} ${order.quantity === 1 ? "Kit" : "Kits"} Verano Protegido. Entrega: ${order.deliveryDescription}. Total referencial: ${money(order.total)}.`;
  const phone = CONFIG.whatsappNumber.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
