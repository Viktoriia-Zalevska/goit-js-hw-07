// З використанням властивостей і методів DOM - елементів, напиши скрипт,
// який:

// Порахує й виведе в консоль кількість категорій в ul#categories,
// тобто елементів li.item.
// Для кожного елемента li.item у списку ul#categories знайде й виведе в консоль текст
//  заголовка елемента (тегу <h2>) і кількість елементів у категорії (усіх <li>, вкладених у нього).

'use strict';

const categories = document.querySelectorAll('#categories .item');

console.log('Number of categories: ', categories.length);

categories.forEach(category => {
  const title = category.querySelector('h2');
  const elements = category.querySelectorAll('li');

  console.log('Category: ', title.textContent);
  console.log('Elements: ', elements.length);
});
