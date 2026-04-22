function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const refs = {
  btn: document.querySelector('button.change-color'),
  colorOutput: document.querySelector('span.color'),
};

refs.btn.addEventListener('click', event => {
  const color = getRandomHexColor();
  document.body.style.backgroundColor = color;
  refs.colorOutput.textContent = color;
});