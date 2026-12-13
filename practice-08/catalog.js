const catalog = document.getElementById("catalog");
const tiles = Array.from(catalog.querySelectorAll(".tile"));
const search = document.querySelector("#search");
const sort = document.getElementById("sort");

function selectedPrice(tile) {
  const index = tile.querySelector(".size:checked").value;
  return parseInt(tile.querySelector(".rate" + index).textContent, 10);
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
