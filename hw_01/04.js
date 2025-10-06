function sieveOfEratosthenes(n) {
  if (
    typeof n !== 'number' ||
    !Number.isInteger(n) ||
    n < 1
  ) {
    return [];
  }

  let arr = [];

  for (let i = 2; i <= n; i++)
    arr.push(i);

  for (let i = 0; i < arr.length; i++) {
    let N = arr[i];
    if (N !== 0) {
      for (let j = i + N; j < arr.length; j += N)
        arr[j] = 0;
    }
  }

  return arr.filter(x => x !== 0);
}

function firstNPrimeNumbers(n) {
  let p_n = n < 6 ? n * Math.log(n) : Math.ceil(n * (Math.log(n) + Math.log(Math.log(n))));
  let sieve = sieveOfEratosthenes(p_n);

  return sieve.slice(0, n);
}

console.log('Первые 10 простых чисел - ' + firstNPrimeNumbers(10));
console.log('Первые 30 простых чисел - ' + firstNPrimeNumbers(30));
