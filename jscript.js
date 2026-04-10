const verdict = document.querySelector(".verdict");
const count = document.querySelector("#count");
const message = document.createElement("p");

let choices = document.querySelectorAll("button");
choices.forEach((choice) => {choice.addEventListener("click", () => {
    let yourChoice = choice.id;
    playRound(robotChoice(), yourChoice);
    })
})

function robotChoice(){
   let num = Math.floor(Math.random() * 3)
   return num === 2 ? "scissors" : num === 1 ? "paper" : "rock";
}

let robotScore = 0;
let yourScore = 0;

    function playRound (robotChoice, yourChoice){

        switch(yourChoice){
            case robotChoice:
                message.textContent = "TIE";
                break;
            case "rock":
                robotChoice == "scissors" ? 
                (yourScore ++, message.textContent = "You win: " + yourChoice + " beats " + robotChoice) :
                (robotScore ++, message.textContent = "You lose: " + robotChoice + " beats " + yourChoice);
                break;
            case "paper":
                robotChoice == "rock" ? 
                (yourScore ++, message.textContent = "You win: " + yourChoice + " beats " + robotChoice) :
                (robotScore ++, message.textContent = "You lose: " + robotChoice + " beats " + yourChoice);
                break;
            case "scissors":
                robotChoice == "paper" ? 
                (yourScore ++, message.textContent = "You win: " + yourChoice + " beats " + robotChoice) :
                (robotScore ++, message.textContent = "You lose: " + robotChoice + " beats " + yourChoice);
                break;
        }

        verdict.appendChild(message);
        count.textContent = yourScore + ":" + robotScore;

        if(robotScore === 5|| yourScore === 5){
        if(robotScore == 5){
            message.textContent = "End >> You (" + yourScore + ") lost, against: 5 wins from Robot";
            robotScore = 0;
            yourScore = 0;
        }
        else if(yourScore == 5){
            message.textContent = "End >> You reached 5 and won~ against: (" + robotScore + ") from Robot";
            robotScore = 0;
            yourScore = 0;
        }
        }

    }

