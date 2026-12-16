const form = document.getElementById("checkout");
const address = document.getElementById("address");
const submit = document.getElementById("submit");
const errorList = document.getElementById("errors");
const success = document.getElementById("success");
let submitted = false;

function collect() {
  const fields = new FormData(form);
  return {
    customer: fields.get("customer").trim(),
    phone: fields.get("phone").trim(),
    mode: fields.get("mode"),
    address: (fields.get("address") || "").trim(),
    payment: fields.get("payment"),
    guests: Number(fields.get("guests")),
    comment: fields.get("comment").trim(),
    confirm: fields.has("confirm"),
  };
}

function update() {
  const pickup = form.elements.mode.value === "pickup";
  address.disabled = pickup;
  address.required = !pickup;
  document.getElementById("pickup-info").hidden = !pickup;
  const order = collect();
  const errors = validate(order);
  const valid = cart.length > 0 && Object.keys(errors).length === 0;
  submit.disabled = cart.length === 0;
  submit.classList.toggle("ready", valid);
  success.textContent = "";
  errorList.replaceChildren();
  for (const field of form.elements) {
    field.removeAttribute("aria-invalid");
  }
  if (submitted) {
    for (const [id, message] of Object.entries(errors)) {
      document.getElementById(id).setAttribute("aria-invalid", "true");
      const li = document.createElement("li");
      li.textContent = message;
      errorList.appendChild(li);
    }
  }
  const bill = receipt(order);
  document.getElementById("bill").textContent =
    "Доставка: " + rubles(bill.shipping) + " · Итого: " + rubles(bill.total);
  return valid ? bill : null;
}

for (const line of cart) {
  const { title, options, cost } = describe(line);
  const li = document.createElement("li");
  li.textContent = title + " (" + options + ") × " + line.qty + ": " + rubles(cost);
  document.getElementById("items").appendChild(li);
}
document.querySelector(".summary").hidden = !cart.length;
document.getElementById("cart-empty").hidden = cart.length > 0;
for (const link of document.querySelectorAll('a[href^="index.html"]')) {
  link.href = cartLink("index.html") + link.hash;
}
form.addEventListener("input", update);
form.addEventListener("change", update);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  submitted = true;
  const result = update();
  if (!result) {
    return;
  }
  console.log("Заказ", result);
  success.textContent = "Заказ проверен и выведен в консоль.";
});

update();
