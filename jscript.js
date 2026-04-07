
function robotChoice(){
   let num = Math.floor(Math.random() * 3)
   return num === 2 ? "scissors" : num === 1 ? "paper" : "rock";
}
function yourChoice(){
    let hand = window.prompt("Rock, paper or scissors?", "")
    return hand.toLowerCase();
}

let robotScore = 0;
let yourScore = 0;

function playGame (playRound){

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
    }

    // for(let countRound = 0 ; countRound < 5 ; countRound++){
        const yourHand = yourChoice();
        const robotHand = robotChoice();
        playRound (robotHand, yourHand);    
    // }
    if(yourScore > robotScore){
        console.log("You (" + yourScore + ") won~ against >> " + robotScore);
    }
    else if(yourScore < robotScore){
        console.log("You (" + yourScore + ") lost, against: " + robotScore);
    }else{
        console.log(yourScore + "-" + robotScore + ": It's a tie!");
    }

}

playGame();
