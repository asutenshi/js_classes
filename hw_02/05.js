let personnel = {
    'manager': 'Алиса',
    'developer': 'Борис',
    'designer': 'Клара'
};

let personnel2 = structuredClone(personnel);

personnel2.manager = 'Виктор';
personnel2.developer = 'Галина';
personnel2.designer = 'Дмитрий';

let personnelString = JSON.stringify(personnel, null, 2);
let personnel2String = JSON.stringify(personnel2, null, 2);

console.log("Объект 'персонал':");
console.log(personnelString);

console.log("\nОбъект 'персонал 2':");
console.log(personnel2String);
