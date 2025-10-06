const readline = require('readline-sync');
let name = readline.question("What is your name? ");
console.log("Hello, " + name + "!");
let question1 = readline.question("What primitive data type represents textual data? ");
let question2 = readline.question("What primitive data type represents numeric data? ");
let question3 = readline.question("What keyword allows you to create variables that cannot change? ");
let question4 = readline.questionInt("Which number is classified as a falsy value in a Boolean function? ");
let question5 = readline.question("Which readline-sync method accepts numbers with a decimal point? ");
console.log(name + " answered: 1. "+question1+ " 2. "+question2+ " 3. "+question3+ " 4. "+question4+ " 5. "+question5);


//What primitive data type represents textual data?
//What primitive data type represents numeric data?
//What keyword allows you to create varaiables that cannot change?
//Which number is classified as a falsy value in a Boolean function?
//Which readline-sync method accepts numbers with a decimal point?

