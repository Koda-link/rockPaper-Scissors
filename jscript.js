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
                console.log("TIE");
                break;
            case "rock":
                robotChoice == "scissors" ? 
                (yourScore ++, console.log("You win: " + yourChoice + " beats " + robotChoice)) :
                (robotScore ++, console.log("You lose: " + robotChoice + " beats " + yourChoice));
                break;
            case "paper":
                robotChoice == "rock" ? 
                (yourScore ++, console.log("You win: " + yourChoice + " beats " + robotChoice)) :
                (robotScore ++, console.log("You lose: " + robotChoice + " beats " + yourChoice));
                break;
            case "scissors":
                robotChoice == "paper" ? 
                (yourScore ++, console.log("You win: " + yourChoice + " beats " + robotChoice)) :
                (robotScore ++, console.log("You lose: " + robotChoice + " beats " + yourChoice));
                break;
        }
        if(robotScore === 5|| yourScore === 5){
        if(robotScore == 5){
            console.log("End >> You (" + yourScore + ") lost, against: 5 wins from Robot");
            robotScore = 0;
            yourScore = 0;
        }
        else if(yourScore == 5){
            console.log("End >> You reached 5 and won~ against: (" + robotScore + ") from Robot");
            robotScore = 0;
            yourScore = 0;
        }
        }

    }

