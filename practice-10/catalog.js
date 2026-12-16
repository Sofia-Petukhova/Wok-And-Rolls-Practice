function options(dish, field, values) {
  if (!values.length) {
    return "";
  }
  const labels = values.map(
    (text, i) => `
 <label>
   <input type="radio" class="${field}" name="${field}${dish.id}" value="${i}" ${i === 0 ? "checked" : ""}>
   <span>${text}</span>
 </label>`,
  );
  return '<div class="line">' + labels.join("") + "</div>";
}

// Все карточки строятся по одному образцу из локального меню.
function card(dish) {
  const prices = dish.price.map((price, i) => `<span class="rate${i}">${price} ₽</span>`);
  return `
 <div class="tile col-xs-12 col-sm-6 col-md-4 col-lg-3" data-id="${dish.id}" data-category="${dish.category}">
   <article class="dish">
     <img class="photo" src="${dish.image}" alt='${dish.title}' width="345" height="230">
     <h3>${dish.title}</h3>
     <div class="options">
       ${options(dish, "sauce", dish.sauces)}
       ${options(dish, "size", dish.amount)}
     </div>
     <div class="buy">
       <div class="price">${prices.join("")}</div>
       <button class="btn cta add" type="button" aria-label='Добавить ${dish.title}'>
         <span class="glyphicon glyphicon-plus" aria-hidden="true"></span> Добавить
       </button>
     </div>
   </article>
 </div>`;
}

const catalog = document.getElementById("catalog");
catalog.innerHTML = menu.map(card).join("");
const tiles = Array.from(catalog.querySelectorAll(".tile"));
const search = document.querySelector("#search");
const sort = document.getElementById("sort");

function selectedPrice(tile) {
  const index = tile.querySelector(".size:checked").value;
  return dishById(Number(tile.dataset.id)).price[index];
}

function filterMenu() {
  const chosen = document.querySelector(".filter:checked");
  const text = search.value.trim().toLowerCase();
  const title = (tile) => tile.querySelector("h3").textContent.trim();
  const ordered = tiles.slice();
  if (sort.value === "name") {
    ordered.sort((a, b) => title(a).localeCompare(title(b), "ru"));
  }
  if (sort.value === "asc" || sort.value === "desc") {
    const direction = sort.value === "asc" ? 1 : -1;
    ordered.sort((a, b) => direction * (selectedPrice(a) - selectedPrice(b)));
  }
  const focused = catalog.querySelector(":focus");
  let count = 0;
  for (const tile of ordered) {
    const inGroup = chosen.value === "0" || chosen.value === tile.dataset.category;
    tile.hidden = !(inGroup && title(tile).toLowerCase().includes(text));
    if (!tile.hidden) {
      count++;
    }
    catalog.appendChild(tile);
  }
  focused?.focus();
  document.getElementById("menu").textContent =
    chosen.value === "0" ? "Все блюда" : chosen.getAttribute("aria-label");
  document.getElementById("no-results").hidden = count !== 0;
}

search.addEventListener("input", filterMenu);
sort.addEventListener("change", filterMenu);
document
  .querySelectorAll(".filter,.size")
  .forEach((input) => input.addEventListener("change", filterMenu));
filterMenu();

const gallery = tiles.slice(0, 4).map((tile) => tile.querySelector("img"));
let current = 0;

function slide(step) {
  current = (current + step + gallery.length) % gallery.length;
  const photo = document.getElementById("slide");
  photo.src = gallery[current].src;
  photo.alt = gallery[current].alt;
  document.getElementById("caption").textContent =
    photo.alt + " · " + (current + 1) + " из " + gallery.length;
}

document.getElementById("prev").onclick = () => {
  slide(-1);
};

document.getElementById("next").addEventListener("click", () => {
  slide(1);
});

slide(0);
