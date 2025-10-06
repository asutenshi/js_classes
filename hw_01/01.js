function gcd(a, b) {
  if (
    typeof a !== 'number' || typeof b !== 'number' ||
    !Number.isInteger(a) || !Number.isInteger(b) ||
    a < 1 || b < 1
  ) {
    return null;
  }

  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

function areCoprime(a, b) {
  return gcd(a, b) === 1;
}

console.log('Взаимно просты ли числа 15 и 20? - ' + areCoprime(15, 20));
console.log('Взаимно просты ли числа 15 и 19? - ' + areCoprime(15, 19));
