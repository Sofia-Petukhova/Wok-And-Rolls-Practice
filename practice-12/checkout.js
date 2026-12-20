const $form = $("#checkout");
let submitted = false;

function collect() {
  return {
    customer: $("#buyer").val().trim(),
    phone: $("#phone").val().trim(),
    mode: $("[name=mode]:checked").val(),
    address: $("#address").prop("disabled") ? "" : $("#address").val().trim(),
    payment: $("#payment").val(),
    guests: Number($("#guests").val()),
    comment: $("#comment").val().trim(),
    confirm: $("#confirm").prop("checked"),
  };
}

function update() {
  const pickup = $("[name=mode]:checked").val() === "pickup";
  $("#address").prop({ disabled: pickup, required: !pickup });
  $("#pickup-info").prop("hidden", !pickup);
  const order = collect();
  const errors = validate(order);
  const valid = cart.length > 0 && $.isEmptyObject(errors);
  $("#submit").prop("disabled", cart.length === 0);
  $("#submit").toggleClass("ready", valid);
  $("#success,#errors").empty();
  $form.find(":input").removeAttr("aria-invalid");
  if (submitted) {
    $.each(errors, (id, message) => {
      $("#" + id).attr("aria-invalid", "true");
      $("<li>").text(message).appendTo("#errors");
    });
  }
  const bill = receipt(order);
  $("#bill").text(
    "Доставка: " + rubles(bill.shipping) + " · Итого: " + rubles(bill.total),
  );
  return valid ? bill : null;
}

$.each(cart, (_, line) => {
  const { title, options, cost } = describe(line);
  $("<li>")
    .text(title + " (" + options + ") × " + line.qty + ": " + rubles(cost))
    .appendTo("#items");
});

$(".summary").prop("hidden", !cart.length);
$("#cart-empty").prop("hidden", cart.length > 0);

$('a[href^="index.html"]').attr("href", function (index, href) {
  return href.replace("index.html", cartLink("index.html"));
});

$form.on("input change", update);

$form.on("submit", (event) => {
  event.preventDefault();
  submitted = true;
  const result = update();
  if (!result) {
    return;
  }
  console.log("Заказ", result);
  $("#success").text("Заказ проверен и выведен в консоль.");
});

update();
