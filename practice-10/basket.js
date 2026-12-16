const rows = document.getElementById("rows");
const notice = document.querySelector("#notice");
let hideNotice;

function renderBasket() {
  saveCart();
  rows.replaceChildren();

  cart.forEach((line, index) => {
    const { title, options, cost } = describe(line);
    const row = document.createElement("div");
    row.className = "basket-row";
    row.dataset.index = index;
    const picture = document.createElement("img");
    picture.src = dishById(line.id).image;
    picture.alt = title;
    const name = document.createElement("strong");
    name.className = "item-name";
    name.textContent = title;
    const details = document.createElement("small");
    details.textContent = options;
    name.appendChild(details);
    const controls = document.createElement("div");
    controls.className = "quantity";

    function button(action, text, label) {
      const element = document.createElement("button");
      element.type = "button";
      element.dataset.action = action;
      element.textContent = text;
      element.setAttribute("aria-label", label + " " + title);
      return element;
    }

    controls.append(
      button("minus", "−", "Уменьшить"),
      String(line.qty),
      button("plus", "+", "Увеличить"),
    );
    const price = document.createElement("b");
    price.textContent = rubles(cost);
    const remove = button("remove", "×", "Удалить");
    remove.className = "remove";
    row.append(picture, name, controls, price, remove);
    rows.appendChild(row);
  });

  document.getElementById("count").textContent = sum(cart.map((item) => item.qty));
  document
    .querySelectorAll("#total,#subtotal")
    .forEach((node) => (node.textContent = rubles(totalPrice())));
  document.getElementById("empty").hidden = cart.length > 0;
  document.getElementById("clear").hidden = !cart.length;
  document.querySelector(".basket-bottom").hidden = !cart.length;
  document.getElementById("checkout-link").href = cartLink("order.html");
}

for (const add of document.getElementsByClassName("add")) {
  add.addEventListener("click", () => {
    const tile = add.closest(".tile");
    const id = Number(tile.dataset.id);
    const size = Number(tile.querySelector(".size:checked").value);
    const sauce = Number(tile.querySelector(".sauce:checked")?.value || 0);
    addItem(id, size, sauce);
    renderBasket();
    notice.textContent = dishById(id).title + " в корзине";
    clearTimeout(hideNotice);
    hideNotice = setTimeout(() => (notice.textContent = ""), 1600);
  });
}

// Делегирование события от новых кнопок к общему контейнеру.
rows.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  const index = Number(button.closest(".basket-row").dataset.index);
  const action = button.dataset.action;
  changeItem(index, action);
  renderBasket();
  notice.textContent = "";

  const row = rows.children[index] || rows.lastElementChild;
  const nextButton = row?.querySelector('[data-action="' + action + '"]');
  (nextButton || document.getElementById("basket")).focus();
});

document.querySelector("#clear").addEventListener("click", () => {
  cart.length = 0;
  renderBasket();
  notice.textContent = "";
  document.getElementById("basket").focus();
});

renderBasket();
