// Напиши скрипт, який змінює колір фону елемента < body > через інлайн - стиль по кліку
// на button.change - color і задає це значення кольору текстовим вмістом для span.color.

('use strict');

const refs = {
  changeColorBtn: document.querySelector('.change-color'),
  outputColor: document.querySelector('.color'),
  body: document.body,
};

refs.changeColorBtn.addEventListener('click', onchangeColorBtn);

function onchangeColorBtn() {
  refs.body.style.backgroundColor = refs.outputColor.textContent =
    getRandomHexColor();
}

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
