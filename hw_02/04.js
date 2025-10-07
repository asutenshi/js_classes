let week = {
    1: 'Понедельник',
    2: 'Вторник',
    3: 'Среда',
    4: 'Четверг',
    5: 'Пятница',
    6: 'Суббота',
    7: 'Воскресенье',
    
    getCurrentDay: function() {
        let dayIndex = new Date().getDay();
        if (dayIndex === 0) {
            dayIndex = 7;
        }
        console.log(`Сегодня: ${this[dayIndex]}`);
    }
};

week.getCurrentDay();
