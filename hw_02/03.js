let dictionary = {
    'en': {
        'hello': 'привет',
        'world': 'мир',
        'apple': 'яблоко',
        'good morning': 'доброе утро'
    },
    'ru': {
        'привет': 'hello',
        'мир': 'world',
        'яблоко': 'apple',
        'доброе утро': 'good morning'
    }
};

function translate(text, lang) {
    let langDict = dictionary[lang];
    if (!langDict) {
        return "Язык не поддерживается.";
    }
    return langDict[text.toLowerCase()] || "Перевод не найден.";
}

console.log(`"Hello" на русский: ${translate('Hello', 'en')}`);
console.log(`"Мир" на английский: ${translate('Мир', 'ru')}`);
console.log(`"Good morning" на русский: ${translate('Good morning', 'en')}`);
console.log(`"Солнце" на английский: ${translate('Солнце', 'ru')}`);
