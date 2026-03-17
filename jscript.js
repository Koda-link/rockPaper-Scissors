function robotChoice(){
   let num = Math.floor(Math.random() * 3)
   return num === 2 ? "scissors" : num === 1 ? "paper" : "rock";
}
