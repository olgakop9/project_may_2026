

const sixthBook2 = document.querySelectorAll('.book')[2];
const sixthBookList2 = sixthBook2.querySelector('ul');

// Создаем новый элемент
const newChapter2 = document.createElement('li');
newChapter2.textContent = 'Глава 8: За пределами ES6';

// Вставляем перед приложением A (индекс 9)
sixthBookList2.insertBefore(newChapter2, sixthBookList2.children[9]);
// новые изменения
