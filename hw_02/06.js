let schoolSubjects = {
    list: 'Математика,Физика,История',

    addSubject: function(subject) {
        let subjectsArray = this.list.split(',');
        if (!subjectsArray.includes(subject)) {
            subjectsArray.push(subject);
            this.list = subjectsArray.join(',');
            console.log(`Предмет "${subject}" добавлен.`);
        } else {
            console.log(`Предмет "${subject}" уже есть в списке.`);
        }
    },

    removeSubject: function(subject) {
        let subjectsArray = this.list.split(',');
        let index = subjectsArray.indexOf(subject);
        if (index !== -1) {
            subjectsArray.splice(index, 1);
            this.list = subjectsArray.join(',');
            console.log(`Предмет "${subject}" удален.`);
        } else {
            console.log(`Предмет "${subject}" не найден в списке.`);
        }
    }
};

console.log('Начальный список:', schoolSubjects.list);

schoolSubjects.addSubject('Химия');
console.log('После добавления "Химия":', schoolSubjects.list);

schoolSubjects.addSubject('Математика');
console.log('После повторного добавления "Математика":', schoolSubjects.list);

schoolSubjects.removeSubject('Физика');
console.log('После удаления "Физика":', schoolSubjects.list);

schoolSubjects.removeSubject('Биология');
console.log('После попытки удаления "Биология":', schoolSubjects.list);
