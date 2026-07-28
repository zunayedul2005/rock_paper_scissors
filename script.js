let humanPoint = 0;
let computerPoint = 0;
//Dom manipulation
const buttons = document.querySelectorAll("button");
const result = document.querySelector("#result");
const scoreboard = document.querySelector("#scoreboard");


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



function playRound (humanChoice, computerChoice) {

    if(humanPoint == 5 || computerPoint == 5) {
        humanPoint = 0;
        computerPoint = 0;
    }




    if (humanChoice === computerChoice) {
        result.textContent = `It's a tie!, both players chose ${humanChoice}`;
    }

    else if (
        humanChoice === "rock" && computerChoice ==="scissors" ||
        humanChoice === "paper" && computerChoice ==="rock" ||
        humanChoice === "scissors" && computerChoice ==="paper"

    ) {

        result.textContent = `You win this round! ${humanChoice} beats ${computerChoice}`;
        humanPoint++;
    } 

    else {
        result.textContent = `You lose this round! ${computerChoice} beats ${humanChoice}`;
        computerPoint++;
    }


    scoreboard.textContent = `Score = Player:${humanPoint} | Computer:${computerPoint}`;

   if (humanPoint ==5) {
        result.textContent = `You won the game with ${humanPoint}:${computerPoint} points!`;
    }
    else if (computerPoint==5) {
        result.textContent = `You lost the game with ${computerPoint}:${humanPoint} points!`;
    }
    

}
 

for (const button of buttons) {
    button.addEventListener("click", () =>{
        playRound(button.id, getComputerChoice())
    })
};

