function calculate() {
  const numbers = parsePrices($("#prices").val());
  const valid = numbers.length > 0;
  $("#calc-error").text(valid ? "" : "Введите числа через пробел.");
  $("#sum").text(valid ? rubles(sum(numbers)) : "-");
  $("#min").text(valid ? rubles(minimum(numbers)) : "-");
  $("#average").text(valid ? rubles(average(numbers)) : "-");
}

$("#calc").on("submit", (event) => {
  event.preventDefault();
  calculate();
});

calculate();
