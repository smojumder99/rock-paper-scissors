// 1. Initialize scores globally
let humanScore = 0;
let computerScore = 0; 

// 2. Select DOM elements
const buttons = document.querySelectorAll("button");
const scoreBoard = document.querySelector("#scoreboard");
const resultsDiv = document.querySelector("#results");

// Display initial score
scoreBoard.textContent = "Your score: " + humanScore + " | Computer score: " + computerScore;

function getComputerChoice() {
    let compChoice = Math.floor(Math.random() * 3);
    if (compChoice <= 0) {
        return "rock";
    } else if (compChoice <= 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(humanChoice, computerChoice) {
    let roundMessage = "";

    // Determine round winner
    if (humanChoice === computerChoice) {
        roundMessage = "It's a tie!";
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;                         
        roundMessage = `You win! ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;                         
        roundMessage = `You lose! ${computerChoice} beats ${humanChoice}.`;
    }

    // DOM Update: Display round result and running score (Req 2.3 & 2.4)
    resultsDiv.textContent = roundMessage;
    scoreBoard.textContent = "Your score: " + humanScore + " | Computer score: " + computerScore;

    // Check if someone reached 5 points (Req 2.4)
    if (humanScore === 5 || computerScore === 5) {
        announceWinner();
    }
}

function announceWinner() {
    if (humanScore > computerScore) {
        resultsDiv.textContent = "Game Over: You win the game!! 🎉";
    } else {
        resultsDiv.textContent = "Game Over: You lost the game. 🤖";
    }

    // Optional: Disable buttons so the game stops playing after 5 points
    buttons.forEach((button) => {
        button.disabled = true;
    });
}

// 3. Set up event listeners ONCE (Req 2.2)
buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        // Only play if neither player has reached 5 points yet
        if (humanScore < 5 && computerScore < 5) {
            // Fixed the typo: added () to toLowerCase
            const humanSelection = e.target.textContent.toLowerCase();
            const computerSelection = getComputerChoice();
            
            playRound(humanSelection, computerSelection);
        }
    });
});