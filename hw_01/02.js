function isPrime(a) {
  if (
    typeof a !== 'number' ||
    !Number.isInteger(a) ||
    a < 2
  ) {
    return false;
  }

  if (a < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(a); i+= 1) {
    if (a % i === 0) {
      return false;
    }
  }

  return true;
}

console.log('Является ли 17 простым числом? - ' + isPrime(17));
console.log('Является ли 20 простым числом? - ' + isPrime(20));
