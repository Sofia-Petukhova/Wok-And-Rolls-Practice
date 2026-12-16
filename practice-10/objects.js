// Конструктор блюда и два метода для расчета цены.
function Product(title, price, pieces) {
  this.title = title;
  this.price = price;
  this.pieces = pieces;
}

Product.prototype.unitPrice = function () {
  return this.price / this.pieces;
};

Product.prototype.total = function (portions) {
  return this.price * portions;
};

// Метод meanPrice не попадает в перебор for...in.
Object.defineProperty(Array.prototype, "meanPrice", {
  configurable: true,
  enumerable: false,
  value: function () {
    return this.length ? average(this) : null;
  },
});

// Литерал, конструктор и Object.create. Читаем и меняем свойства двумя способами.
const roll = new Product("Калифорния", 350, 4);
const set = new Product("Амигос", 1200, 1);
const special = Object.create(roll);
special.title = "Калифорния на двоих";
special["pieces"] = 8;
special.price = 700;
const example = { dish: roll.title };
example["quantity"] = 2;
example.amount = roll.total(example["quantity"]);
