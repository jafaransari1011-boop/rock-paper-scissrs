let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choices");

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const ComputerScorePara = document.querySelector("#Computer-score");


const drawGame = () => {
    msg.innerText = "Game was Draw. play again.";
    msg.style.backgroundColor = "Blue";
}

const showWinner = (userWin , userChoice , ComputerChoice) => { 
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = 'You win! Your ${userChoice} beats ${ComputerChoice}';
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        ComputerScorePara.innerText = computerScore;
        msg.innerText = `You lost. ${ComputerChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const genComputerChoice = () => {
    const options =["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() *3);
    return options[randIdx];
}

const playGame = (userChoice) => {
    console.log("userChoice = " , userChoice);
    const ComputerChoice = genComputerChoice();
    console.log("CompuerChoice= " , ComputerChoice );

    if (userChoice === ComputerChoice) {
        drawGame();
    } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWin = ComputerChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = ComputerChoice === "scissors" ? false : true;
    } else {
      //rock, paper
      userWin = ComputerChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, ComputerChoice);
  }
};

choices.forEach((choice) => {
    choice.addEventListener ("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});