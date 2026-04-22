function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const refs = {
  boxAmount: document.querySelector('input'),
  btnCreate: document.querySelector('[data-create]'),
  btnDestroy: document.querySelector('[data-destroy]'),
  divOutput: document.querySelector('div#boxes'),
};

const createBoxes = (amount) => {
  const boxesArr = [];
  const initialBoxSize = 30;

  for (let i = 0; i < amount; i++) {
    const templateDiv = `
    <div style="width: ${initialBoxSize + i * 10}px; height: ${initialBoxSize + i * 10}px; background-color: ${getRandomHexColor()}"></div>
    `;
    boxesArr.push(templateDiv);
  }
  refs.divOutput.insertAdjacentHTML('beforeend', boxesArr.join(''));
  refs.boxAmount.value = "";
}

refs.btnCreate.addEventListener('click', event => {
  createBoxes(Number(refs.boxAmount.value));
})

refs.btnDestroy.addEventListener('click', event => {
  refs.divOutput.innerHTML = '';
})