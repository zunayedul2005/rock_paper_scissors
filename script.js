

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


function playRound (humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`It's a tie!, both players chose ${humanChoice}`);
        return "tie";
    }

    if (
        humanChoice === "rock" && computerChoice ==="scissors" ||
        humanChoice === "paper" && computerChoice ==="rock" ||
        humanChoice === "scissors" && computerChoice ==="paper"

    ) {

        console.log(`You win this round! ${humanChoice} beats ${computerChoice}`);
        return "human";
    } 

    else {
        console.log(`You lose this round! ${computerChoice} beats ${humanChoice}`);
        return "computer";
    }
}


function playGame(){
    
    let humanPoint = 0;
    let computerPoint = 0;

    for (let i=0; i<5; i++) {
        let human_choice = getHumanChoice();
        let pc_choice  =getComputerChoice();

        let winner = playRound(human_choice, pc_choice);

        if (winner ==="human") {
            humanPoint++;    
        }
        else if (winner ==="computer") {
            computerPoint++;
        }

    }


   if (humanPoint > computerPoint) {
        console.log(`You won the game with ${humanPoint}:${computerPoint} points!`);
    }
    else if (humanPoint === computerPoint) {
        console.log(`It's a tie game with ${humanPoint}:${computerPoint} points!`);
    }
    else {
        console.log(`You lost the game with ${computerPoint}:${humanPoint} points!`);
    }
}



playGame();