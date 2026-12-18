const $rows = $("#rows");
let hideNotice;

function clearNotice() {
  $("#notice").empty();
}

function renderBasket() {
  saveCart();
  $rows.empty();

  cart.forEach((line, index) => {
    const { title, options, cost } = describe(line);
    const $row = $("<div>").addClass("basket-row").attr("data-index", index);
    const $picture = $("<img>").attr({ src: dishById(line.id).image, alt: title });
    const $name = $("<strong>")
      .addClass("item-name")
      .text(title)
      .append($("<small>").text(options));

    function button(action, text, label) {
      return $("<button>")
        .attr({
          type: "button",
          "data-action": action,
          "aria-label": label + " " + title,
        })
        .text(text);
    }

    const $controls = $("<div>")
      .addClass("quantity")
      .append(
        button("minus", "−", "Уменьшить"),
        String(line.qty),
        button("plus", "+", "Увеличить"),
      );
    const $price = $("<b>").text(rubles(cost));
    const $remove = button("remove", "×", "Удалить").addClass("remove");
    $row.append($picture, $name, $controls, $price, $remove).appendTo($rows);
  });

  $("#count").text(sum(cart.map((item) => item.qty)));
  $("#total,#subtotal").text(rubles(totalPrice()));
  $("#empty").prop("hidden", cart.length > 0);
  $("#clear,.basket-bottom").prop("hidden", !cart.length);
  $("#checkout-link").attr("href", cartLink("order.html"));
}

$(".add").on("click", function () {
  const $tile = $(this).closest(".tile");
  const id = Number($tile.attr("data-id"));
  const size = Number($tile.find(".size:checked").val());
  const sauce = Number($tile.find(".sauce:checked").val() || 0);
  addItem(id, size, sauce);
  renderBasket();
  $("#notice").text(dishById(id).title + " в корзине");
  clearTimeout(hideNotice);
  hideNotice = setTimeout(() => $("#notice").empty(), 1600);
});

$rows.on("click", "button", function () {
  const index = Number($(this).closest(".basket-row").attr("data-index"));
  const action = $(this).attr("data-action");
  changeItem(index, action);
  renderBasket();
  clearNotice();

  if (cart.length) {
    $rows
      .children()
      .eq(Math.min(index, cart.length - 1))
      .find('[data-action="' + action + '"]')
      .trigger("focus");
  } else {
    $("#basket").trigger("focus");
  }
});

$("#clear").on("click", () => {
  cart.length = 0;
  renderBasket();
  clearNotice();
  $("#basket").trigger("focus");
});

renderBasket();
