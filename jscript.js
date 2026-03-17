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

