function kebabToCamelCase(str) {
    let parts = str.split('-');
    let result = parts[0];
    for (let i = 1; i < parts.length; i++) {
        result += parts[i].at(0).toUpperCase() + parts[i].substring(1);
    }
    return result;
}

let kebabString = "background-color";
let camelCaseString = kebabToCamelCase(kebabString);
console.log(`"${kebabString}" -> "${camelCaseString}"`);

let anotherKebabString = "list-style-image";
let anotherCamelCaseString = kebabToCamelCase(anotherKebabString);
console.log(`"${anotherKebabString}" -> "${anotherCamelCaseString}"`);
