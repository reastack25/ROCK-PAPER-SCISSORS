function getComputerChoice() {
    const randomNumber = Math.random(); 
    if (randomNumber < 0.33) {
        return 'rock';
    } else if (randomNumber < 0.66) {
        return 'paper';
    } else {
        return 'scissors';
    }
}

function getHumanChoice() {
    let choice = prompt("Enter your choice (rock, paper, or scissors):").toLowerCase().trim();
        while (choice !== 'rock' && choice !== 'paper' && choice !== 'scissors') {
        choice = prompt("Invalid choice! Please enter rock, paper, or scissors:").toLowerCase().trim();
    }
    
    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let roundsPlayed = 0;
    
   function playRound(humanChoice, computerChoice) {
                alert(`Computer chose: ${computerChoice}\nYou chose: ${humanChoice}`);
        
        console.log(`You chose: ${humanChoice}`);
        console.log(`Computer chose: ${computerChoice}`);
        
        if (humanChoice === computerChoice) {
            alert("It's a tie!");
            console.log("It's a tie!");
            return 'tie';
        } else if (
            (humanChoice === 'rock' && computerChoice === 'scissors') ||
            (humanChoice === 'paper' && computerChoice === 'rock') ||
            (humanChoice === 'scissors' && computerChoice === 'paper')
        ) {
            alert(`You win! ${humanChoice} beats ${computerChoice}`);
            console.log(`You win! ${humanChoice} beats ${computerChoice}`);
            humanScore++;
            return 'human';
        } else {
            alert(`You lose! ${computerChoice} beats ${humanChoice}`);
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
            computerScore++;
            return 'computer';
        }
    }
    
   // Play 5 rounds using for loop
for (let round = 1; round <= 5; round++) {
    console.log(`\n--- Round ${round} ---`);
    
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    
    playRound(humanSelection, computerSelection);
    
    // Show current score after each round
    alert(`Score after Round ${round}:\nYou: ${humanScore}\nComputer: ${computerScore}`);
    console.log(`Current Score - You: ${humanScore}, Computer: ${computerScore}`);
}

// Display final results after the loop completes
console.log("\n=== GAME OVER ===");
console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);

let finalMessage = `=== GAME OVER ===\nFinal Score:\nYou: ${humanScore}\nComputer: ${computerScore}\n\n`;

if (humanScore > computerScore) {
    finalMessage += "🎉 Congratulations! You win the game!";
    console.log("🎉 Congratulations! You win the game!");
} else if (computerScore > humanScore) {
    finalMessage += "💻 Computer wins the game! Better luck next time!";
    console.log("💻 Computer wins the game! Better luck next time!");
} else {
    finalMessage += "🤝 It's a tie game!";
    console.log("🤝 It's a tie game!");
}

alert(finalMessage);
    
    playNextRound();
}

playGame();