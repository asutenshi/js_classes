function find_divisiors_of_natural_numbers(n) {
  if (
    typeof n !== 'number' || !Number.isInteger(n) ||
    n < 1
  ) {
    return null;
  }

  result = [];

  for (let x = 1; x <= Math.sqrt(n); x++) {
    if (n % x == 0) {
      result.push(x);

      if (x !== n / x) {
        result.push(n / x);
      }
    }
  }

  return result.sort((a, b) => a - b);
}

console.log('Все делители натурального числа 50 - ' + find_divisiors_of_natural_numbers(50));
console.log('Все делители натурального числа 150 - ' + find_divisiors_of_natural_numbers(150));
