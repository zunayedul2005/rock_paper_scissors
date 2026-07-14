function getComputerChoice () {
    let randomNumber = Math.random();

    if (randomNumber< 0.33) {
        return "rock";
    }

    if (randomNumber<0.66) {
        return "paper";
    }
    else return "scissors";
}


function getHumanChoice() {
    let humanChoice = prompt("Please choose between 'rock', 'paper' or 'scissors'.");
    return humanChoice.toLowerCase();
}

