function sieveOfEratosthenes(n) {
  if (
    typeof n !== 'number' ||
    !Number.isInteger(n) ||
    n < 2
  ) {
    return [];
  }

  let arr = []

  for (let i = 2; i <= n; i++)
    arr.push(i);

  for (let i = 0; i < arr.length; i++) {
    let N = arr[i]
    if (N !== 0) {
      for (let j = i + N; j < arr.length; j += N)
        arr[j] = 0
    }
  }

  return arr.filter(x => x !== 0);
}

console.log('Все простые числа до 150 - ' + sieveOfEratosthenes(150));
console.log('Все простые числа до 7 - ' + sieveOfEratosthenes(7));
