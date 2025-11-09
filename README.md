A classic Rock Paper Scissors game built with pure JavaScript that runs in the browser. The game features 5 rounds of gameplay with score tracking and uses browser alerts for user interaction.

🎮 How to Play
1.The game automatically starts when the page loads
2.For each round, enter your choice: "rock", "paper", or "scissors"
3.The computer will randomly select its choice
4.See the results and updated score after each round
5.After 5 rounds, the final winner is announced

Functions Breakdown

getComputerChoice()
Purpose: Generates the computer's random choice

Operators used:
Math.random(): Generates a random decimal between 0 (inclusive) and 1 (exclusive)
<: Less than operator for comparison
if/else if/else: Conditional statements to determine the choice

Logic:
Random number < 0.33 → "rock" (33% probability)
Random number < 0.66 → "paper" (33% probability)
Else → "scissors" (33% probability)

getHumanChoice()
Purpose: Gets and validates the player's choice

Operators used:

prompt(): Browser function to get user input
.toLowerCase(): Converts input to lowercase for case-insensitive comparison
.trim(): Removes whitespace from input
!==: Strict inequality operator for validation
&&: Logical AND operator to check multiple conditions
while: Loop that continues until valid input is received

Logic:
Prompts user for input
Converts to lowercase and trims whitespace
Validates against allowed choices using while loop
Re-prompts if invalid input is detected

playRound(humanChoice, computerChoice)
Purpose: Compares choices and determines round winner

Operators used:
===: Strict equality operator for comparison
&&: Logical AND for multiple conditions
||: Logical OR for multiple win scenarios
++: Increment operator to update scores
Template literals: For dynamic string creation

Game Rules:
Rock beats Scissors
Scissors beats Paper
Paper beats Rock
Same choice results in tie

playGame()
Purpose: Main game controller that manages 5 rounds

Operators used:
===: Strict equality operator for comparison
&&: Logical AND for multiple conditions
||: Logical OR for multiple win scenarios
++: Increment operator to update scores
Template literals: For dynamic string creation

Game Rules:
Rock beats Scissors
Scissors beats Paper
Paper beats Rock
Same choice results in tie

playGame()
Purpose: Main game controller that manages 5 rounds

Browser APIs
alert(): Displays messages to user
prompt(): Gets input from user
console.log(): Debugging output to console

 Winning Conditions
Best of 5 rounds wins the game
Ties don't award points to either player
Final score comparison determines overall winner