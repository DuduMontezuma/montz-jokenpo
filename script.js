const result = document.querySelector(".result");
const humanScore = document.querySelector(".your-score")
const machineScore = document.querySelector(".pc-score")

let humanScoreNumber = 0
let machineScoreNumber = 0

const GAME_OPTIONS = {
    ROCK: 'rock',
    PAPER: 'paper',
    SCISSORS: 'scissors'
}

const playHuman = (humanChoise) => {
  playTheGame(humanChoise, playMachine());
};

const playMachine = () => {
  const choices = [GAME_OPTIONS.ROCK, GAME_OPTIONS.PAPER, GAME_OPTIONS.SCISSORS];
  const randomNumber = Math.floor(Math.random() * 3);

  return choices[randomNumber];
};

const playTheGame = (human, machine) => {

  const imgPlayer = document.getElementById("img-player");
  const imgMachine = document.getElementById("img-machine");

  imgPlayer.src = `./assets/${human}.png`;
  imgMachine.src = `./assets/${machine}.png`;

  imgPlayer.style.visibility = "visible";
  imgPlayer.style.opacity = "1";

  imgMachine.style.visibility = "visible";
  imgMachine.style.opacity = "1";

  if (human === machine) {
    result.innerHTML = "DEU EMPATE!";
  } else if (
    (human === GAME_OPTIONS.ROCK && machine === GAME_OPTIONS.PAPER) ||
    (human === GAME_OPTIONS.PAPER && machine === GAME_OPTIONS.SCISSORS) ||
    (human === GAME_OPTIONS.SCISSORS && machine === GAME_OPTIONS.ROCK)
  ) {
    machineScoreNumber++
    machineScore.innerHTML = machineScoreNumber
    result.innerHTML = "A MÁQUINA VENCEU!";
  } else {
    humanScoreNumber++
    humanScore.innerHTML = humanScoreNumber
    result.innerHTML = "VOCÊ VENCEU!";
  }
};
