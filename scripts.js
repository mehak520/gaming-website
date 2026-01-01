const modal = document.getElementById('myModal');
const closeBtn = document.querySelector('.close');
const modalBtns = document.querySelectorAll('.modal-btn');
const gameContainer = document.getElementById('game-container');
const gameDescription = document.getElementById('game-description');
const resetBtn = document.getElementById('reset-btn');

let currentGameIndex = null;

// -------------------
// Define games
// -------------------
const gameData = [
  { 
    title: 'Color Switch Game', 
    description: 'Click the button to change colors! Earn 1 point for each color change.', 
    init: initColorSwitchGame
  },
  { 
    title: 'Guess the Number', 
    description: 'Guess a number between 1 and 10!', 
    init: initGuessGame
  },
];

// -------------------
// Open modal
// -------------------
modalBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    currentGameIndex = index;
    modal.style.display = 'block';
    gameDescription.textContent = gameData[index].description;
    gameContainer.innerHTML = '';
    gameData[index].init();
  });
});

// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => { if(e.target === modal) modal.style.display = 'none'; });

// Reset game
resetBtn.addEventListener('click', () => {
  if(currentGameIndex !== null){
    gameContainer.innerHTML = '';
    gameData[currentGameIndex].init();
  }
});

// -------------------
// Game 1: Color Switch Game
// -------------------
function initColorSwitchGame() {
  let score = 0;

  const scoreEl = document.createElement('p');
  scoreEl.textContent = 'Score: 0';

  const btn = document.createElement('button');
  btn.textContent = 'Switch Color';

  function randomColor() {
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`;
  }

  btn.addEventListener('click', () => {
    document.body.style.backgroundColor = randomColor();
    score++;
    scoreEl.textContent = 'Score: ' + score;
  });

  gameContainer.appendChild(scoreEl);
  gameContainer.appendChild(btn);
}

// -------------------
// Game 2: Guess the Number
// -------------------
function initGuessGame(){
  const correctNumber = Math.floor(Math.random() * 10) + 1;

  const input = document.createElement('input');
  input.type = 'number';
  input.min = 1;
  input.max = 10;

  const btn = document.createElement('button');
  btn.textContent = 'Guess';

  const result = document.createElement('p');

  btn.addEventListener('click', () => {
    const guess = Number(input.value);
    if(guess === correctNumber){
      result.textContent = '🎉 Correct! You win!';
      result.style.color = 'lightgreen';
    } else if(guess < correctNumber){
      result.textContent = 'Too low! Try again.';
      result.style.color = 'orange';
    } else {
      result.textContent = 'Too high! Try again.';
      result.style.color = 'orange';
    }
  });

  gameContainer.appendChild(input);
  gameContainer.appendChild(btn);
  gameContainer.appendChild(result);
}
