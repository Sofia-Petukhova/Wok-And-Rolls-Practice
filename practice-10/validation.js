function validate(order) {
  const errors = {};
  if (!/^[\p{L}][\p{L} '\u2019-]*[\p{L}]$/u.test(order.customer)) {
    errors.buyer = "Укажите имя из двух или более букв.";
  }
  if (!/^[\d\s()-]+$/.test(order.phone) || order.phone.replace(/\D/g, "").length !== 10) {
    errors.phone = "Введите 10 цифр телефона после +7.";
  }
  if (
    order.mode === "delivery" &&
    (!/\p{L}/u.test(order.address) || !/\d/.test(order.address))
  ) {
    errors.address = "Введите улицу и номер дома для доставки.";
  }
  if (!Number.isInteger(order.guests) || order.guests < 1 || order.guests > 20) {
    errors.guests = "Укажите целое число персон от 1 до 20.";
  }
  if (!order.confirm) {
    errors.confirm = "Подтвердите правильность данных.";
  }
  return errors;
}

function receipt(order) {
  const subtotal = totalPrice();
  const shipping = order.mode === "delivery" && subtotal > 0 && subtotal < 1000 ? 150 : 0;
  return {
    ...order,
    phone: "+7" + order.phone.replace(/\D/g, ""),
    items: cart.map((line) => ({ ...describe(line), quantity: line.qty })),
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}
