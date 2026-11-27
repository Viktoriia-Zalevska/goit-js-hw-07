// Напиши скрипт, який під час набору тексту в інпуті input#name - input(подія input)
// підставляє його поточне значення в span#name - output як ім’я для привітання.
//  Обов’язково очищай значення в інпуті по краях від пробілів методом trim().
// Якщо інпут порожній або містить лише пробіли, то замість імені у спан має
//  підставлятися рядок "Anonymous".

'use strict';

const refs = {
  input: document.querySelector('#name-input'),
  output: document.querySelector('#name-output'),
};

refs.input.addEventListener('input', onInput);

function onInput(e) {
  const inputValue = e.currentTarget.value.trim() || 'Anonymous';

  refs.output.textContent = inputValue;
}
