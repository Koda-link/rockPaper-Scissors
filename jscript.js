let robotScore = 0;
let yourScore = 0;

function robotChoice(){
   let num = Math.floor(Math.random() * 3)
   return num === 2 ? "scissors" : num === 1 ? "paper" : "rock";
}
function yourChoice(){
    const hand = window.prompt("Rock, paper or scissors?", "")
    return hand
}

function playRound (robotChoice, yourChoice){
    switch(yourHand){
        case robotHand:
            console.log("TIE")
            break;
        case "rock":
            robotHand == "scissors" ? 
            console.log("You win: " + yourHand + " beats " + robotHand) :
            console.log("You lose: " + robotHand + " beats " + yourHand);
            break;
        case "paper":
            robotHand == "rock" ? 
            console.log("You win: " + yourHand + " beats " + robotHand) :
            console.log("You lose: " + robotHand + " beats " + yourHand);
            break;
        case "scissors":
            robotHand == "paper" ? 
            console.log("You win: " + yourHand + " beats " + robotHand) :
            console.log("You lose: " + robotHand + " beats " + yourHand);
            break;
    }
}

const yourHand = yourChoice();
const robotHand = robotChoice();
playRound (robotHand, yourHand);
