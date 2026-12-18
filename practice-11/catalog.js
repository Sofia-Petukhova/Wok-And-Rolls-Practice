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

$("#catalog").html(menu.map(card).join(""));
const $tiles = $(".tile");
const $search = $("#search");
const $sort = $("#sort");

function selectedPrice(tile) {
  const index = $(tile).find(".size:checked").val();
  return dishById($(tile).data("id")).price[index];
}

function filterMenu() {
  const chosen = $(".filter:checked").val();
  const text = $search.val().trim().toLowerCase();
  const title = (tile) => $(tile).find("h3").text().trim();
  const ordered = $tiles.get();
  const sort = $sort.val();
  if (sort === "name") {
    ordered.sort((a, b) => title(a).localeCompare(title(b), "ru"));
  }
  if (sort === "asc" || sort === "desc") {
    const direction = sort === "asc" ? 1 : -1;
    ordered.sort((a, b) => direction * (selectedPrice(a) - selectedPrice(b)));
  }
  const $focused = $("#catalog :focus");
  let count = 0;

  $(ordered).each(function () {
    const inGroup = chosen === "0" || chosen === $(this).attr("data-category");
    const visible = inGroup && title(this).toLowerCase().includes(text);
    $(this).prop("hidden", !visible).appendTo("#catalog");
    if (visible) {
      count++;
    }
  });

  $focused.trigger("focus");
  $("#menu").text(chosen === "0" ? "Все блюда" : $(".filter:checked").attr("aria-label"));
  $("#no-results").prop("hidden", count !== 0);
}

$search.on("input", filterMenu);
$sort.add(".filter,.size").on("change", filterMenu);
filterMenu();

const $gallery = $tiles.slice(0, 4).find("img");
let current = 0;

function slide(step) {
  current = (current + step + $gallery.length) % $gallery.length;
  const $photo = $gallery.eq(current);
  $("#slide").attr({ src: $photo.attr("src"), alt: $photo.attr("alt") });
  $("#caption").text(
    $photo.attr("alt") + " · " + (current + 1) + " из " + $gallery.length,
  );
}

$("#prev,#next").on("click", function () {
  slide($(this).is("#prev") ? -1 : 1);
});

slide(0);
