// Задачи 1, 2 и 10
function sum(numbers) {
  let result = 0;
  for (const value of numbers) {
    result += value;
  }
  return result;
}

function minimum(numbers) {
  let min = numbers[0];
  for (const value of numbers) {
    if (value < min) {
      min = value;
    }
  }
  return min;
}

function average(numbers) {
  return sum(numbers) / numbers.length;
}

function parsePrices(text) {
  if (!text.trim()) {
    return [];
  }
  const values = text.trim().split(/\s+/);
  const numbers = [];
  for (const value of values) {
    if (!/^[+-]?\d+([.,]\d+)?$/.test(value)) {
      return [];
    }
    const number = Number(value.replace(",", "."));
    if (!Number.isFinite(number)) {
      return [];
    }
    numbers.push(number);
  }
  return numbers;
}

function rubles(number) {
  return number.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + "\u00a0₽";
}
