function getComputerChoice(){
    let compChoice = Math.floor(Math.random()*3);
    if (compChoice <= 33){
        return "rock";
    }
    else if (compChoice <= 66){
        return "paper";
    }
    else{
        return "scissors";
    }
}


function getHumanChoice(){
    let humanChoice = prompt("Enter rock, paper or scissors")

   return humanChoice;
}





function playGame(){

function playRound(humanChoice, computerChoice) {
    
  if (humanChoice===computerChoice)
    console.log("It's a tie!");

   else if (humanChoice==="rock" && computerChoice==="paper"){
    computerScore++ ;                         
    console.log("You lose! Paper beats Rock");
   }

   else if (humanChoice==="rock" && computerChoice==="scissors"){
    humanScore++;                         
    console.log("You win! Rock beats Scissors");
   }



    else if (humanChoice==="paper" && computerChoice==="rock"){
    humanScore++;                         
    console.log("You Win! Paper beats Rock");
   }

    else if (humanChoice==="paper" && computerChoice==="scissors"){
    computerScore++ ;                         
    console.log("You lose! Scissor beats Paper");
   }


    else if (humanChoice==="scissors" && computerChoice==="rock"){
    computerScore++ ;                         
    console.log("You lose! Rock beats Scissor");
   }

    else if (humanChoice==="scissors" && computerChoice==="paper"){
    humanScore++ ;                         
    console.log("You win! Scissor beats Paper");
   }


}

let humanScore = 0;
let computerScore = 0;  

function doRound(){  
const humanSelection = getHumanChoice().toLowerCase();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
}

doRound();
doRound();
doRound();
doRound();
doRound();

if (humanScore===computerScore){
    console.log("Final score: It's a tie!")
}

else
     console.log(humanScore > computerScore ? "Final Score: You win!!" : "Final Score: You lost");

}

playGame();