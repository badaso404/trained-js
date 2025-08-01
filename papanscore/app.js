const p1Button = document.querySelector("#p1-button");
const p2Button = document.querySelector("#p2-button");
const p1Display = document.querySelector("#p1-display");
const p2Display = document.querySelector("#p2-display");
const resetButton = document.querySelector("#reset");
const maxPoint = document.querySelector("#point");

let p1Score = 0;
let p2Score = 0;
let winGame = 0;
let gameOver = false;

function disableButton() {
	if (winGame == 0) {
		p1Button.setAttribute('disabled', '');
		p2Button.setAttribute('disabled', '');
	} else {
		p1Button.removeAttribute('disabled');
		p2Button.removeAttribute('disabled');
	}
}

function reset(){
  p1Score = 0;
  p2Score = 0;
  gameOver = false;
  p1Display.textContent = 0;
  p2Display.textContent = 0;
}

p1Button.addEventListener("click", function() {
  if (!gameOver) {
    p1Score += 1;
    if (p1Score === winGame) {
      gameOver = true;
    }
    p1Display.textContent = p1Score;
  }
});

p2Button.addEventListener("click", function() {
  if (!gameOver) {
    p2Score += 1;
    if (p2Score === winGame) {
      gameOver = true;
    }
    p2Display.textContent = p2Score;
  }
});


resetButton.addEventListener('click', reset)

maxPoint.addEventListener("change", function() {
  winGame = parseInt(this.value);
  reset();
  disableButton();
})

disableButton();