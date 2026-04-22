const refs = {
  textInput: document.querySelector('input#name-input'),
  textOutput: document.querySelector('span#name-output'),
};

refs.textInput.addEventListener('input', event => {
  const defaultText = 'Anonymous';
  const text = refs.textInput.value.trim();
  if (text !== '') {
    refs.textOutput.textContent = text;
  } else {
    refs.textOutput.textContent = defaultText;
  }
});
