
// 1. Import the math module
// and use it in the application

// TASK 1:
// Make simple calculator app that asks the user for operation to make
// The application will parse the given operation and call the appropriate function
// from the math module.
// The application will then print the result to the console.
// The application will then ask the user if they want to continue.
// If the user wants to continue, the application will repeat the process.
// If the user does not want to continue, the application will exit.



// TASK 2 (Bouns 50 points):
// Make a guessing game that asks the user to guess a number between 0 and 50.
// The application will generate a random number between 0 and 50 using the randomTo50 function.
// The application will then ask the user to guess the number.
// The user has 5 attempts to guess the number. if the attempt is wrong, the application will print "Try again 🤔" to the console.
// If the user does not guess the number correctly 5 times, the application will print "You lost the game!! try again 🤔" to the console.
// If the user guesses the number correctly, the application will print "You won the game!! congrats 🥳🥳" to the console.

// TASK 3 (Bouns 50 points):
// Make a function that ask the user the following questions:
// 1. What is your name?
// 2. What is your age? (if age is not a number or is less than 10, the application will print "Invalid age" and end the program)
// 3. What is the Favorite programming language
// Then after the user answers all the questions, the application will print the following.
// console.log("\n--- Summary ---");
// console.log(`Name: ${name || "(no name)"}`);
// console.log(`Age: ${age}`);
// console.log(`Favorite language: ${fav || "(not specified)"}`);
// console.log("----------------\n");




//////// Answers /////////////:

const readline = require('readline');
const { stdin: input, stdout: output } = require('node:process');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const operations = {
  'add': (a, b) => a + b,
  'subtract': (a, b) => a - b,
  'multiply': (a, b) => a * b,
  'divide': (a, b) => a / b,
  'power': Math.pow,
  'sqrt': Math.sqrt,
  'sin': Math.sin,
  'cos': Math.cos,
  'tan': Math.tan,
  'exp': Math.exp,
  'log': Math.log,
  'log10': Math.log10,
  'factorial': (n) => {
    if (n < 0) throw new Error("Factorial of negative number");
    if (n === 0) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  },
  'degrees': (radians) => radians * 180 / Math.PI,
  'radians': (degrees) => degrees * Math.PI / 180
};

function calculator() {
  rl.question("Enter operation (e.g., 'add 5 3', 'sqrt 16'): ", (input) => {
    input = input.trim().toLowerCase();
    const parts = input.split(' ');
    
    if (parts.length === 0) {
      console.log("No operation entered. Please try again.");
      askToContinue();
      return;
    }
    
    const opName = parts[0];
    const args = parts.slice(1);
    
    if (!operations[opName]) {
      console.log(`Error: Unknown operation '${opName}'. Available operations: ${Object.keys(operations).join(', ')}`);
      askToContinue();
      return;
    }
    
    const opFunction = operations[opName];
    const expectedArgs = opFunction.length;
    
    if (args.length !== expectedArgs) {
      console.log(`Error: ${opName} requires ${expectedArgs} argument(s), but ${args.length} provided.`);
      askToContinue();
      return;
    }
    
    try {
      const numArgs = args.map(arg => {
        if (arg.includes('.')) {
          return parseFloat(arg);
        } else {
          return parseInt(arg, 10);
        }
      });
      
      const result = opFunction(...numArgs);
      console.log(`Result: ${result}`);
    } catch (error) {
      if (error instanceof TypeError) {
        console.log("Error: Invalid number format. Please use numbers like 5 or 3.14");
      } else if (error.message === "Division by zero") {
        console.log("Error: Division by zero is not allowed");
      } else if (error.message === "Factorial of negative number") {
        console.log("Error: Factorial of negative number is not allowed");
      } else {
        console.log(`Error: ${error.message}`);
      }
    }
    
    askToContinue();
  });
}

function askToContinue() {
  rl.question("Do you want to continue? (yes/no): ", (answer) => {
    answer = answer.trim().toLowerCase();
    if (answer === 'yes' || answer === 'y') {
      calculator();
    } else if (answer === 'no' || answer === 'n') {
      console.log("Exiting calculator. Goodbye!");
      rl.close();
    } else {
      console.log("Please enter 'yes' or 'no'");
      askToContinue();
    }
  });
}


calculator();

//////// Task 2 ///////////


const readline = require('readline');


function randomTo50() {
  return Math.floor(Math.random() * 51); 
}

const rl2 = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function startGame() {
  const targetNumber = randomTo50();
  let attemptsLeft = 5;
  
  console.log("Welcome to the Number Guessing Game!");
  console.log("I'm thinking of a number between 0 and 50.");
  console.log("You have 5 attempts to guess it.\n");


  function askForGuess() {
    rl.question(`Attempt ${6 - attemptsLeft}: Enter your guess: `, (answer) => {
      const guess = parseInt(answer);
      
      
      if (isNaN(guess) || guess < 0 || guess > 50) {
        console.log("Please enter a valid number between 0 and 50.");
        askForGuess(); 
        return;
      }
      
      
      if (guess === targetNumber) {
        console.log("\nYou won the game!! congrats 🥳🥳");
        rl.close();
      } else {
        attemptsLeft--;
        
        if (attemptsLeft === 0) {
          console.log("\nYou lost the game!! try again 🤔");
          console.log(`The number was ${targetNumber}.`);
          rl.close();
        } else {
          console.log("Try again 🤔");
          askForGuess();
        }
      }
    });
  }
  
  askForGuess();
}


startGame();


///////////  Task 3 ///////////

const readline = require('readline');

function askQuestions() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  let name = '';
  let age = '';
  let fav = '';

  rl.question('What is your name? ', (answer) => {
    name = answer.trim();

    rl.question('What is your age? ', (answer) => {
      const ageNum = parseInt(answer);
      
      if (isNaN(ageNum) || ageNum < 10) {
        console.log("Invalid age");
        rl.close();
        return;
      }
      age = ageNum;

      rl.question('What is your favorite programming language? ', (answer) => {
        fav = answer.trim();
        
        console.log("\n--- Summary ---");
        console.log(`Name: ${name || "(no name)"}`);
        console.log(`Age: ${age}`);
        console.log(`Favorite language: ${fav || "(not specified)"}`);
        console.log("----------------\n");
        
        rl.close();
      });
    });
  });
}

askQuestions();



