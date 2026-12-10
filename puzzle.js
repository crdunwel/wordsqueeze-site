const choices = document.getElementById('choices');
const response = document.getElementById('response');
const clue = document.getElementById('clue');

choices.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice || choice.getAttribute('aria-disabled') === 'true') return;

  if (choice.hasAttribute('data-answer')) {
    clue.textContent = 'confidence';
    clue.classList.add('solved');
    choice.classList.add('correct');
    for (const button of choices.querySelectorAll('button')) {
      button.setAttribute('aria-disabled', 'true');
    }
    response.textContent = 'Yes! Confidence means believing in what you can do.';
  } else {
    choice.setAttribute('aria-disabled', 'true');
    response.textContent = 'Think of the feeling behind “I can do this!” Try another word.';
  }
});
