function calculate() {
  const numbers = parsePrices(document.getElementById("prices").value);
  const valid = numbers.length > 0;
  document.getElementById("calc-error").textContent = valid
    ? ""
    : "Введите числа через пробел.";
  document.getElementById("sum").textContent = valid ? rubles(sum(numbers)) : "-";
  document.getElementById("min").textContent = valid ? rubles(minimum(numbers)) : "-";
  document.getElementById("average").textContent = valid ? rubles(average(numbers)) : "-";
}

document.getElementById("calc").addEventListener("submit", (event) => {
  event.preventDefault();
  calculate();
});

calculate();
