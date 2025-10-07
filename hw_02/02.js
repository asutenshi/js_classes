const originalArray = [9, 8, 7, 6, 5, 4, 3, 2, 1];

const copy1 = [...originalArray];
const copy2 = Array.from(originalArray);

copy1.reverse();

for (let i = 0; i < Math.floor(copy2.length / 2); i++) {
    [copy2[i], copy2[copy2.length - 1 - i]] = [copy2[copy2.length - 1 - i], copy2[i]];
}

console.log("Оригинальный массив:", originalArray);
console.log("Копия 1 (перевернута):", copy1);
console.log("Копия 2 (перевернута):", copy2);
