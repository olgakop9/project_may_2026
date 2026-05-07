// Восстановить порядок книг.

const books = document.querySelectorAll('.book');

const booksContainer = document.querySelector('.books');

// Меняем местами первую и вторую книгу
booksContainer.insertBefore(books[1], books[0]);
// Меняем местами третью и шестую книгу
booksContainer.insertBefore(books[4], books[2]);
booksContainer.append(books[2]);

const backgroundImageBooks = document.querySelectorAll('.book');

// Перебираем все книги и меняем фон
books.forEach(book => {
  book.style.backgroundImage = "url('./image/open_book.jpg')";
 book.style.backgroundSize = "cover";
    book.style.backgroundRepeat = "no-repeat";
    book.style.padding = "20px"; 
    book.style.marginBottom = "15px"; 
   book.style.backgroundPosition = "center";
   book.style.color = "black";
   
});

// Исправить заголовок в книге 3( Получится - "Книга 3. this и Прототипы Объектов")
// Находим все заголовки книг
const bookTitles = document.querySelectorAll('.book h2 a');

// Третья книга в неправильном порядке находится на 5-й позиции (индекс 4)
bookTitles[2].textContent = 'Книга 3. this и Прототипы Объектов';


const adv = document.querySelector('.adv');
adv.remove();

// Восстановить порядок глав во второй и пятой книге


//Ищем вторую книгу
// Доберемся до нужного элемента



// Текущий порядок:
// 0 введение
// 1 предисловие
// 2 приложение 
// 3 глава 1
// 4 глава 4
// 5 глава 5
// 6 глава 2
// 7 приложение А
// 8 глава 3
// 9 приложение B
// 10 приложение D


const secondBook = document.querySelectorAll('.book')[0];
const secondBookItems = secondBook.querySelectorAll('li');

// Переносим Приложение C в предпоследнюю позицию (индекс 2)
secondBookItems[2].insertAdjacentElement('beforebegin', secondBookItems[10]);
secondBookItems[2].insertAdjacentElement('beforebegin', secondBookItems[2]);

// Переносим Главу 2 на место после Главы 1 (индекс 6)
secondBookItems[6].insertAdjacentElement('afterend', secondBookItems[6]);

// Переносим Главу 3 на место после Главы 2 (индекс 8)
secondBookItems[8].insertAdjacentElement('afterend', secondBookItems[8]);

// Переносим Приложение A после Главы 5 (индекс 7)
secondBookItems[7].insertAdjacentElement('afterend', secondBookItems[7]);

// Переносим Приложение B после Приложения A (индекс 9)
secondBookItems[9].insertAdjacentElement('afterend', secondBookItems[9]);

// Восстановить порядок глав в пятой книге
const fifthBook = document.querySelectorAll('.book')[3];
const fifthBookItems = fifthBook.querySelectorAll('li');

// Переносим Главу 1 в начало (индекс 10)
fifthBookItems[10].insertAdjacentElement('afterbegin', fifthBookItems[10]);

// Переносим Главу 2 после Главы 1 (индекс 2)
fifthBookItems[2].insertAdjacentElement('afterend', fifthBookItems[2]);

// Переносим Главу 3 после Главы 2 (индекс 4)
fifthBookItems[4].insertAdjacentElement('afterend', fifthBookItems[4]);

// Переносим Главу 5 после Главы 3 (индекс 6)
fifthBookItems[6].insertAdjacentElement('afterend', fifthBookItems[6]);

// Переносим Главу 6 после Главы 5 (индекс 7)
fifthBookItems[7].insertAdjacentElement('afterend', fifthBookItems[7]);


// В шестой книге добавить главу “Глава 8: За пределами ES6” и поставить её в правильное место
// В шестой книге добавить главу “Глава 8: За пределами ES6” и поставить её в правильное место
const sixthBook = document.querySelectorAll('.book')[2];
console.log('Шестая книга:', sixthBook);

const sixthBookList = sixthBook.querySelector('ul');
console.log('Список ul:', sixthBookList);
console.log('Количество элементов в списке:', sixthBookList.children.length);
console.log('9-й элемент:', sixthBookList.children[9]);

// Создаем новый элемент
const newChapter = document.createElement('li');
newChapter.textContent = 'Глава 8: За пределами ES6';

// Вставляем перед приложением A
sixthBookList.insertBefore(newChapter, sixthBookList.children[9]);