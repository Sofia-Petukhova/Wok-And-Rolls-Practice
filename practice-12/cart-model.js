const menu = [
  {
    id: 0,
    image: "img/1.jpg",
    title: "Амигос",
    category: 1,
    amount: ["1 шт.", "2 шт.", "4 шт."],
    price: [1200, 2400, 4800],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 5,
    image: "img/6.jpg",
    title: "Калифорния",
    category: 2,
    amount: ["4 шт.", "8 шт.", "16 шт."],
    price: [350, 700, 1400],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 12,
    image: "img/9.jpg",
    title: "Курица терияки с рисом",
    category: 4,
    amount: ["1 шт.", "2 шт.", "4 шт."],
    price: [290, 580, 1160],
    sauces: [],
  },
  {
    id: 8,
    image: "img/4.jpg",
    title: "Острый сет",
    category: 1,
    amount: ["3 шт.", "6 шт.", "12 шт."],
    price: [330, 660, 1320],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 4,
    image: "img/7.jpg",
    title: "Ролл с беконом",
    category: 2,
    amount: ["4 шт.", "8 шт.", "16 шт."],
    price: [200, 400, 800],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 1,
    image: "img/2.jpg",
    title: "Клаб хаус",
    category: 1,
    amount: ["1 шт.", "2 шт.", "4 шт."],
    price: [1000, 2000, 4000],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 13,
    image: "img/10.jpg",
    title: "Овощи с лапшой удон",
    category: 4,
    amount: ["1 шт.", "2 шт.", "4 шт."],
    price: [340, 680, 1360],
    sauces: [],
  },
  {
    id: 18,
    image: "img/11.jpg",
    title: 'Вишневый сок "Я"',
    category: 5,
    amount: ["0,5 л", "1 л", "2 л"],
    price: [190, 280, 390],
    sauces: [],
  },
  {
    id: 6,
    image: "img/8.jpg",
    title: "Курица BBQ",
    category: 2,
    amount: ["4 шт.", "8 шт.", "16 шт."],
    price: [300, 600, 1200],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 9,
    image: "img/5.jpg",
    title: "Запеченный сет",
    category: 1,
    amount: ["3 шт.", "6 шт.", "12 шт."],
    price: [300, 600, 1200],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 3,
    image: "img/3.jpg",
    title: "Мега-сет",
    category: 1,
    amount: ["1 шт.", "2 шт.", "4 шт."],
    price: [1300, 2600, 5200],
    sauces: ["васаби", "соевый соус"],
  },
  {
    id: 16,
    image: "img/12.jpg",
    title: "Зеленый чай Lipton Ice Tea",
    category: 5,
    amount: ["0,5 л", "1 л", "2 л"],
    price: [180, 250, 350],
    sauces: [],
  },
];

function dishById(id) {
  return menu.find((dish) => dish.id === id);
}

const cart = readCart();

function describe(line) {
  const dish = dishById(line.id);
  const options = [dish.amount[line.size], dish.sauces[line.sauce]]
    .filter(Boolean)
    .join(", ");
  return { title: dish.title, options, cost: dish.price[line.size] * line.qty };
}

function totalPrice() {
  return sum(cart.map((line) => describe(line).cost));
}

function addItem(id, size, sauce) {
  const existing = cart.find(
    (item) => item.id === id && item.size === size && item.sauce === sauce,
  );
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, size, sauce, qty: 1 });
  }
}

function changeItem(index, action) {
  const item = cart[index];
  if (action === "plus") {
    item.qty++;
  }
  if (action === "minus") {
    item.qty--;
  }
  if (action === "remove" || item.qty === 0) {
    cart.splice(index, 1);
  }
}

function readCart() {
  const params = new URLSearchParams(location.search);
  const result = [];
  for (const value of params.getAll("item")) {
    if (!/^\d+-\d+-\d+-\d+$/.test(value)) {
      continue;
    }
    const [id, size, sauce, qty] = value.split("-").map(Number);
    const dish = dishById(id);
    if (!dish || !dish.amount[size]) {
      continue;
    }
    if (sauce !== 0 && !dish.sauces[sauce]) {
      continue;
    }
    if (Number.isSafeInteger(qty) && qty > 0) {
      result.push({ id, size, sauce, qty });
    }
  }
  return result;
}

function writeCart(params) {
  params.delete("item");
  for (const item of cart) {
    params.append("item", [item.id, item.size, item.sauce, item.qty].join("-"));
  }
}

function saveCart() {
  const url = new URL(location.href);
  writeCart(url.searchParams);
  if (url.href !== location.href) {
    history.replaceState(history.state, "", url);
  }
}

function cartLink(page) {
  const params = new URLSearchParams();
  writeCart(params);
  return cart.length ? page + "?" + params : page;
}
