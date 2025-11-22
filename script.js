// // Java Script - kya hoti hai, kyu use hoti hai.
// // Java script is scripting language that used to create dynamic intractive pages in website.

// // var let and const
// //console prompt and aleart
// // string kya hota hai 
// // slice template string (template literal ``) split replace include

// // console.log("hello anuj")
// // console.info("hello this is information")
// // console.warn("this is warning!")
// // console.error("this is error")
// // let username = prompt("enter a name ?");
// // console.log(username);
// // let username = prompt("Enter your Name ?");

// // let details = `The name of User is ${username}`;

// // console.log("kaise ho anuj")
// // console.info("hii anuj")
// // console.error("hello")
// // console.warn("youre doing wrong")
// // let a = prompt("name ?")
// // alert("are you 18+ ?")

// // Operators 
// //

// // Conditional statement
// // if
// // if ( 10>5 ) {
// //     console.log("True");
// // }

// practice quetions operatos 
// 1. Basic Arithmetic Operators
// Write a program to add, subtract, multiply and divide two numbers.
// let a = 10;
// let b = 5;
// console.log("addition is :",a+b);
// console.log("subtraction is :",a-b);
// console.log("multiplicarion is :",a*b);
// console.log("division is :",a/b);
// console.log("modulus is :",a%b);

// What will be the output?
// console.log(10 % 3); ans 1
// console.log(2 ** 3); ans 8
// console.log(5 + 2 * 3); ans 11

// What will this print?
// let x = 5;
// x++; here is 5
// console.log(x); ans 6
// --x; here is 5
// console.log(x); ans 5

// Write a program to find the remainder when one number is divided by another.
// let a = 47;
// let b = 6;
// let ans = a%b;
// console.log("modulus is :",ans);

// 🟢 2. Assignment Operators
// Write a small program: 👉 Predict the final value of a.

// let a = 10;
// a += 5;
// a -= 3;
// console.log(a); ans = 12

// What is the difference between = and +=?
// = use for assignment it is assign a value to variable and += this is a shorthand operator that add a value and assign to same operand or operator.

// Convert this normal operation into shorthand:
// x = x * 4;
// ans : x *= 4

// Write a program using *= operator to double a number.
// let a = 10
// console.log("double value of",a,"is :",a *= 2);

// 🔵 3. Comparison Operators
// What will be the output?
// console.log(5 > 3); // true
// console.log(10 <= 5); //false
// console.log(7 == "7"); //true
// console.log(7 === "7"); //false

// Explain the difference between == and === with examples.
// == to is loose checking operator it is check a values only not check a type of data and === is strict comparison operator it is check both data and also a datatype.

// Write a program to check if a number is positive, negative, or zero.
// let num = -4;
// if(num > 0) console.log(num," is a positive number,");
// else if(num = 0) console.log(num,"is a zero.");
// else console.log(num,"is nagative number.");

// Write a condition that checks whether marks is greater than or equal to 40 (pass/fail).
// let marks = 98;
// if(marks >= 40) console.log("Congratulations ! you are Pass.");
// else console.log("Try again ! you are Fail.");

// 🟣 4. Logical Operators
// What will this print?
// let a = 10, b = 5;
// console.log(a > 5 && b < 10); //true
// console.log(a < 5 || b < 10); //true
// console.log(!(a > 5)); //false

// Write a program to check if a number is divisible by both 2 and 3.
// let num = 24;
// if(num%2 === 0 && num%3===0) console.log("yes",num,"is divisable by 2 and 3 both.");
// else console.log("NO",num,"is not divisable by 2 and 3 both.");

// Write a program to check if a person’s age is between 18 and 60.
// let age = 46;
// let check = age>=18 && age<61;
// console.log(check);

// What is the difference between && and ||?
// difference between && and || is if we use &&(AND) operator so its condition is want a both sides is true so it will produse result is true and ||(OR) operator want any single side want true so it will output is true.

// 🔴 5. String Operators
// What will be the output?
// let first = "Hello";
// let second = "World";
// console.log(first + " " + second); // Hello World

// Write a program to concatenate (join) first name and last name.
// let firstName = "Anuj";
// let lastName = "Gawande";
// console.log(firstName + " " + lastName);

// What happens when you use + between a number and string?
// console.log(5 + "5"); //55
// console.log("5" + 5 + 5); //555
// console.log(5 + 5 + "5"); //105

// 🟠 6. Ternary Operator
// Write a program using ternary operator to check if a number is even or odd.
// let num = 7;
// let result = (num % 2 === 0) ? "Even" : "Odd";
// console.log(result);

// Rewrite this if-else in one line using ternary:
// if (marks >= 40) {
//   console.log("Pass");
// } else {
//   console.log("Fail");
// }
// let marks = 96;
// marks>=40 ? console.log("Pass") : console.log("Fail");

// 🟢 7. Type & Special Operators
// What will be the output?
// console.log(typeof "Hello"); // String
// console.log(typeof 100); // Number
// console.log(typeof true); //Boolean
// console.log(typeof null); //Object
// console.log(typeof undefined); //Undifind

// What is the result of:
// typeof NaN; //Number

// What will this print?
// let arr = [1,2,3];
// console.log(arr instanceof Array); //True
// console.log(arr instanceof Object); //True

// 🟣 8. Bonus (Mix Concepts)
// Predict the output:
// console.log(10 + "10"); //1010
// console.log(10 - "5"); //5
// console.log("10" * 2); //20
// console.log("10" / "2"); //5
// console.log("10" - "hello"); //NaN

// What will be printed?
// let x = 0;
// console.log(x || 100); // 100
// console.log(x && 100); // 0


// 🟢 1. Basic If Statement
// Write a program to check if a number is positive.
// let num = 65;
// if(num>=0) console.log("Number is Positive :",num);
// else console.log("Number is Nagative :",num);

// Write a program to check if a person is eligible to vote (age ≥ 18).
// let isAge = 6;
// if (isAge >= 18) console.log("You're Eligible for Vote");
// else console.log("You're Not eligibe for Vote.");

// What will be the output? Ans is Big Done
// let num = 10;
// if (num > 5)
//   console.log("Big"); 
// console.log("Done");

// If x = 5, will this code print “Yes”? Why or why not? 
// yes it is print Yes because x value is 5 and its a number and compare with 5 and that is a number and == is not check datatype but not check a value.
// let x = 5;
// if (x == 5)
//   console.log("Yes");

// 🟡 2. If-Else Statement
// Write a program to check whether a number is even or odd.
// let num = 57;
// if(num%2===0) {
//     console.log("Number is Even :",num);
// } else {
//     console.log("Number is Odd ",num);
// }

// Write a program to check if a person can drive (age ≥ 18).
// let canDrive = 45;
// if(canDrive >= 18) console.log("yes you can drive.");
// else console.log("no you can drive.");

// What will be the output?
// let a = 20;
// if (a < 10)
//   console.log("Small");
// else
//   console.log("Big");

// Write a program to check whether temperature is “Hot” (≥30) or “Cold” (<30).
// let temp = 39;
// if(temp >= 30) console.log("HOT");
// else console.log("COLD");

// 🔵 3. Else-If Ladder
// Write a program to grade students based on marks:
// 90–100 → A
// 80–89 → B
// 70–79 → C
// <70 → Fail
// function grade() {
//     marks = 99;
//     if(marks >= 90 && marks <=100) console.log("Grade A");
//     if(marks >= 80 && marks <90) console.log("Grade B");
//     if(marks >= 70 && marks < 80) console.log("Grade c");
//     if(marks < 70) console.log("Fail");
// }
// grade();

// Write a program to find the largest of three numbers.
// let a = 23, b = 5, c = 21;
// function largestNumber(a, b, c) {
//     if(a>b && a>c) return a;
//     if(b>a && b>c) return b;
//     if(c>a && c>b) return c;
// }
// let result = largestNumber(a,b,c);
// console.log("largest number is :",result);

// Write a program to check whether a given year is leap year or not.
// let year = 2004;
// if(year%4 === 0) console.log("Year",year,"is a leap Year.");
// else console.log("Year",year,"is Not a leap Year.");













//-------------------------------------------- Write a program to display the type of triangle (Equilateral, Isosceles, Scalene).

















// 🟣 4. Switch Statement
// Write a program to print the day name based on day number (1 = Monday, 7 = Sunday).
// let day = 5;
// switch(day) {
//     case 1: console.log("Monday");
//     break;
//     case 2: console.log("Tuesday");
//     break;
//     case 3: console.log("Wednesday");
//     break;
//     case 4: console.log("thrusday");
//     break;
//     case 5: console.log("Friday");
//     break;
//     case 6: console.log("Saturday");
//     break;
//     case 7: console.log("Sunday");
//     break;
//     default: console.log("wrong case enter")
// }

// Write a program that takes a number (1–3) and prints:
// 1 → “Red”
// 2 → “Green”
// 3 → “Blue”
// Otherwise → “Invalid Color”
// let colorNumber = 2;
// switch(colorNumber) {
//     case 1: console.log("Red");
//     break;
//     case 2: console.log("Green");
//     break;
//     case 3: console.log("Blue");
//     break;
//     default: console.log("Invalid Color");
// }

// Write a program to perform a basic calculator using switch:
// let a = 10, b = 5;
// let op = "+";
// Output => 15
// let a = 10, b = 5;
// let op = "+";
// switch(op) {
//     case '+': console.log(a+b);
//     break;
//     case '-': console.log(a-b);
//     break;
//     case '*': console.log(a*b);
//     break;
//     default: console.log("Invalid op");
// }

// What happens if you don’t write break inside switch?
// if not right a break inside the switch case so a problem occur that is this a one case has matched so without break all cases are run after that case run.

// 🔴 5. Nested If

// Write a program to check if a number is positive and even.

// Write a program to check if a student passed (marks ≥ 40) and scored a grade (A/B/C).

// Write a program to check if a person can vote and if yes, also check if they are eligible for driving license (age ≥ 18 and ≥ 16 respectively).

// 🟠 6. Ternary Operator

// Write a program using ternary to check if a number is even or odd.

// Convert this code into ternary:

// if (age >= 18)
//   console.log("Adult");
// else
//   console.log("Minor");


// Write a program to print:

// “Pass” if marks ≥ 40

// “Fail” otherwise

// 🟣 7. Early Return Pattern

// Write a function checkAge(age) that:

// returns "Invalid age" if age < 0

// returns "Too young" if age < 18

// returns "Adult" otherwise

// Write a function that checks if a number is positive; if not, return early with "Not positive".

// What’s the advantage of using early return instead of multiple else if blocks?

// 🟢 8. Bonus / Concept Mix

// Predict the output:

// let x = 10;
// if (x > 5) {
//   if (x > 8)
//     console.log("Large");
//   else
//     console.log("Medium");
// } else {
//   console.log("Small");
// }


// What will be the output?

// let color = "red";
// switch(color) {
//   case "blue": console.log("Cool");
//   case "red": console.log("Hot");
//   default: console.log("Neutral");
// }


// Write a program to check whether a given character is vowel or consonant.

// Write a program to find maximum between two numbers using both if-else and ternary.



//Loops 
// 1. print 1- 10 using for loop 
// 2. Print 10 - 1 using while loop
// 3. Print Even number of 1 to 20 using a for loop.
// for(let i=1; i<21; i++) {
//     if(i%2===0)
//         console.log("even number is ",i);
// }

// 4. Print odd Number using while loop from 1 to 15
// let i=1;
// while(i<16) {
//     if(!(i%2===0))
//         console.log("Odd number is :",i);
//     i++;
// }

// 5. Print the Multiplication of 5 using while loop.
// let i=1;
// while(i<11) {
//     console.log("5 * ",i,":",5*i);
//     i++;
// }

// find the sum of numbers from 1 to 100 using a loop.
// let count = 0;
// for(let i=1; i<101; i++) {
//     count += i;
// }
// console.log("Sum of 1 to 100 is :",count);

// Print all Numbers between 1 to 50 that are divisable by 3.
// let i = 1;
// while(i<51) {
//     if(i%3===0)
//         console.log("divisable by 3 is :",i);
//     i++;
// }

// Level 1: Basic Loop Understanding (Counting & Printing)
// 1 se 10 tak numbers print karo.
// for(let i=1; i<11; i++) {
//     console.log(i);
// }

// 10 se 1 tak numbers reverse me print karo.
// for(let i=10; i>0; i--){
//     console.log(i);
// }

// Sirf even numbers print karo 1 se 20 tak.
// for(let i=1; i<=20; i++) {
//     if(i%2===0) console.log(i);
// }
// // secound explanation 
// for(let i=2; i<=20; i+=2) {
//     console.log(i);
// }

// Sirf odd numbers print karo 1 se 20 tak.
// for(let i=1; i<21; i++) {
//     if(i%2===1) {
//         console.log(i);
//     }
// }

// User se ek number lo, aur uske table print karo. (Example: input = 5 → output = 5, 10, 15, 20...)
// let num = +prompt("Number dalo Table ke liye."); // Number and parseInt for change a string to a number
// for(let i=1; i<11; i++) {
//     console.log(`${i} * ${num} = ${i*num}`);
// }

// 1 se 50 tak numbers ka sum nikal ke print karo.
// let sum = 0;
// for(let i=1; i<51; i++) {
//     sum = sum+i;
// }
// console.log(sum);

// 1 se 10 tak ke squares print karo (1², 2², 3²...).
// for(let i=1; i<11; i++) {
//     console.log(`${i} * ${i} = ${i**2}`); // i*i 
// }

// 1 se 10 tak ke cube print karo.
// for(let i=1; i<11; i++) {
//     console.log(`${i} cube is : ${i**3}`);
// }

// 🟡 Level 2: Loop ke andar logic banana.
// User se ek number lo, aur check karo ki wo even hai ya odd.
// let num = Number(prompt("Number daalo check karne ke liye."));
// if(num%2===0) console.log(`Number is Even Number. ${num}`);
// else console.log(`Number is odd ${num}`);

// 1 se 100 tak sirf wo numbers print karo jo 3 ke multiples hain.
// for(let i=1; i<101; i++) {
//     if(i%3===0) console.log(`number that is divisible by ${i}`);
// }

// 1 se 100 tak wo numbers print karo jo 3 aur 5 dono ke multiple hain (FizzBuzz logic).
// for(let i=1; i<100; i++) {
//     if(i%3===0 && i%5===0) console.log(`Number is that divisible by 3 and 5 both ${i}`);
// }

// Ek number lo aur uska factorial nikal ke print karo (Example: 5 → 5×4×3×2×1 = 120).
// let num = Number(prompt("Number daalo factorial ke liye."));
// let fact = 1;
// for(let i=1; i<=num; i++) {
//     fact *= i;
// }
// console.log(fact);

// Ek number lo aur uske digits ka sum nikal ke print karo (Example: 123 → 6).
// let num = Number(prompt("Enter a Number : "));
// let sum = 0, count = 0;
// while(num > 0) {
//     count = num%10;
//     num = Math.floor(num/10);
//     sum += count;
// }
// console.log(sum);

// Ek number lo aur uske digits reverse karke print karo (Example: 123 → 321).
// let num = Number(prompt("haa bhai number daalo yr jaldi se"));
// let reverseNum = 0;
// while(num>0) {
//     let rem = num%10;
//     reverseNum *= 10;
//     reverseNum += rem;
//     num = Math.floor(num/10);
// }
// console.log(reverseNum);

// 🟠 Level 3: Patterns (Logic + Loop Combo)
// 👉 Ye thoda fun part hai, logic improve hota hai.
// Star pattern banao:
// *
// **
// ***
// ****
// *****
// for (let i = 1; i <= 5; i++) {
//   let stars = ""; // ek line ke stars store karne ke liye
//   for (let j = 1; j <= i; j++) {
//     stars += "*"; // ek hi line me add karte jao
//   }
//   console.log(stars); // ek line print karo
// }

// Reverse pattern banao:
// *****
// ****
// ***
// **
// *
// for(let i=5; i>0; i--) {
//     let star = "";
//     for(let j=i; j>=1; j--) {
//         star += "*";
//     }
//     console.log(star);
// }

// Number pattern banao:
// 1
// 12
// 123
// 1234
// 12345

// Square pattern banao (5x5 stars):
// *****
// *****
// *****
// *****
// *****


// Triangle pattern (using numbers):

// 1
// 22
// 333
// 4444
// 55555

// 🔵 Bonus Challenge (Socho aur likho)

// 1 se 100 tak sab numbers ka sum print karo jo odd hain.

// 1 se 100 tak sab numbers ka sum of even numbers nikal ke print karo.

// Ek number lo aur check karo ki wo prime number hai ya nahi.

// Fibonacci series print karo (Example: 0, 1, 1, 2, 3, 5, 8...).


// Level 1 – Pure Beginner Practice
// 7. Ask user’s age and check if eligible to vote If age >= 18 → “Eligible”, else → “Not eligible”
// let age = +prompt("enter your age");
// if(age>18) console.log("youre eligible for vote.");
// else console.log("not eligible.");

// 8. Print multiplication table of 5 Use loop to print 5 × 1 to 5 × 10.
// let num = 5;
// for(let i=1; i<11; i++) {
//     console.log(`${num} * ${i} = ${num*i}`);
// }

// 9. Count how many numbers between 1 and 15 are greater than 8 Loop and count conditionally.
// let count = 0;
// for(let i=1; i<16; i++){
//     if(i > 8) count++;
// }
// console.log(`numbers is : ${count}`);

// 10. Ask user for password and print access status Hardcoded correct password. Compare with user input.
// let realPassword = "Hardcoded";
// let userPassword = prompt("Enter a password : ");
// while(realPassword !== userPassword) {
//     prompt("enter password :");
// }
// console.log("access is grant!");


// Level 2 – Slightly Tougher but Logical
// 11. Allow only 3 attempts to enter correct password If user gets it right early, stop. If not → “Account locked”
// first method
// let userPassword = prompt("Enter Password");
// let correctPassword = "Anuj";
// if (userPassword === correctPassword) {
//     console.log("Welcome to your account");
// } else {
//     userPassword = prompt("Enter Password");
//     if (userPassword === correctPassword) {
//         console.log("Welcome to your account");
//     }
//     else {
//         userPassword = prompt("Enter Password");
//         if (userPassword === correctPassword) {
//             console.log("Welcome to your account");
//         }
//         else {
//             console.log("Account locked");
//         }
//     }
// }
// secound method
// let userPassword = prompt("Enter Your Password");
// let correctPassword = "locked", count = 1;
// while(userPassword !== correctPassword) {
//     userPassword = prompt("Enter Your Password");
//     count++;
//     if(count === 3) {
//         console.log("Account is Blocked!");
//         break;
//     }
// }
// if(userPassword === correctPassword) console.log("Welcome to Profile");

// 12. Ask user for words until they type “stop”. Count how many times they typed “yes” - Loop until "stop" is typed. Count "yes".
// let userValue = prompt("Enter words");
// let count = 0;
// if(userValue === 'yes') count++;
// while(userValue !== "stop") {
//     userValue = prompt("Enter words");
//     if(userValue == "yes") count++;
// }
// console.log(`yes is ${count} times`);

// 13. Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop.
// for(let i=1; i<51; i++) {
//     if(i%7 === 0) {
//         console.log(i);
//     }
// }

// 14. Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.
// let sum = 0;
// for(let i=1; i<31; i++){
//     if(i%2!==0) {
//         sum += i;
//     }
// }
// console.log(`sum of odd numbers is ${sum}`);

// 15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.
// let num = +prompt('Enter number');
// while(!(num%2===0)){
//     num = +prompt("Enter a number");
//     if(num%2===0){
//         break;
//     }
// }
// console.log('stop you entered even number')

// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.
// let firstNumber = +prompt("Enter first number");
// let lastNumber = +prompt("Enter last number");
// if(firstNumber < lastNumber){
//     for(let i=firstNumber+1; i<lastNumber; i++) {
//         console.log(i);
//     }
// }

// 17. Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.
// let count = 0;
// for(let i=1; i<21; i++) {
//     if(i%2!==0) {
//         console.log(i);
//         count++;
//         if(count === 3) break;
//     }
// }

// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.
// let count = 0;
// for(let i=1; i<=5; i++) {
//     let num = prompt("Enter a Number");
//     if(num > 0) count++;
// }
// console.log(`Positive counts are : ${count}`);

// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”


//functions practice 
// function Expression : 
// function abcd() {
//     console.log("hello function");
// }
// abcd();
// abcd();

// Function Declaration :
// let val = function() {
//     console.log("function declaration");
// }
// val();
// val();

// fat arrow function
// let func = ()=> {
//     console.log("heal your self.");
// }
// func();
// func();

// Parameters and Arguments 
// let a = function(a, b) {
//     console.log(a+b);
// }
// a(); // NaN
// a(10, 20); // 30
// a(10, 20, 30); //30
// a('a', 10, 20); // a10

// first class function in js - it is a function ko values ki tarah treat karte hai 
// let func = function() {
//     console.log("ye ek function hai jise func variable jo hai is function ko ek variable ki tarah leta hai.");
// }
// func();
// function ab(v1) {
//     v1();
// }
// ab(function() {
//     console.log("ye ek function hai jise ek value ki tarah treat kar rha hai jise argument me v1 parameter me bhej rha hai and use print kara rha hai.");
// })

//pass the function into another function and exute it inside.
// function abcd(val) {
//     val();
// } 
// abcd(function() {
//     console.log("hello this is me.");
// })

// Higher order functions 
// HOF function vo functions hote hai jo return kare kisi bhi function ko ya fir function ko accept kare parameter me to use ham hod function kehte hai 
// function sum(a,b) {
//     return function() {
//         console.log(a+b);
//     }
// }
// sum(45, 30)();

// Pure vs impure functions 
// pure functions is a functions who cant use change a outside values and impure functions is a functions that is change a outside values.
// let a = 20;
// function sum(x = 30) {
//     console.log(a+x);
// }
// sum();
// function sumchange(x=30) {
//     a += x;
//     console.log(a);
// }
// console.log(a);
// sumchange();
// console.log(a);

// Clousers in Java Script

// Js functions Practice sheet
// 🟢 LEVEL 1 – Basic (Concept Clear Karne Ke Liye)

// 1️⃣ Ek function banao jo 2 number ka sum kare aur result return kare.
// function sum(num1, num2) {
//     return num1 + num2;
// }
// let sumValue = sum(4, 3);
// console.log(sumValue);
// // Expected Output: 7


// 2️⃣ Ek function likho greetUser(name) jo "Hello, <name>" print kare.
// function greetUser(name) {
//     console.log(`hello ${name}`);
// }
// greetUser("anuj");

// // Input: greetUser("Anuj")
// // Output: Hello, Anuj


// 3️⃣ Ek function banao isEven(num) jo check kare number even hai ya odd.
// function isEven(num) {
//     if(num%2 === 0) return console.log(`${num} is Even number.`);
//     return console.log(`${num} is odd Number.`);
// }
// isEven(4);
// isEven(7);
// // Input: isEven(4) → true
// // Input: isEven(5) → false


// 4️⃣ Ek function banao jisme default parameter ho (e.g. country = "India").
// function greet(name = "user", country = "India") {
//     console.log(`Hello i am ${name} From ${country}`);
// }
// greet("Anuj");
// // Input: greet("Anuj") → "Hello Anuj from India"


// 5️⃣ Ek arrow function likho jo 3 number ka average nikalta hai.
// let average = (a, b, c) => {
//     let avg = (a+b+c)/3;
//     return avg;
// }
// console.log(average(3, 6, 9));
// // Input: avg(3,6,9) → 6

// 🟡 LEVEL 2 – Intermediate (Logic + Parameter Practice)

// 6️⃣ Ek function likho findMax(...nums) jo rest operator use karke
// sabse bada number return kare.

// // Input: findMax(2,8,5,1) → 8


// 7️⃣ Ek function multiplyArray(arr) likho jo array ke sare elements multiply kare.

// // Input: [2,3,4] → Output: 24


// 8️⃣ Ek function likho jo pure vs impure concept dikhaye:
// Ek variable bahar ho aur ek andar — dono ke output alag dekho.
// let count = 5;
// function sum(num) { // impure Funtion
//     count++;
//     return num + count;
// }
// sum(10);
// function sum(num) { // pure Funtion
//     let newCount = count;
//     newCount++;
//     return num + newCount;
// }
// sum(10);

// 9️⃣ Ek function likho jisme early return ho:
// Agar age < 18 to "Not eligible", warna "Welcome".
// function checkAge(age) {
//     if(age < 18) return "Not eligible.";
//     return "Welcome";
// }
// console.log(checkAge(16));
// // Input: checkAge(16) → "Not eligible"


// 🔟 Ek function likho jo square() function ko dusre function ke andar call kare.
// (Practice for first-class + higher-order function)
// function square(n){ return n*n; }
// function operate(fn, value){ return fn(value); }
// console.log(operate(square, 5)); // 25

// create a reusable discount calculator
// function discountCalci(discount) {
//     return function(price) {
//         return price * (discount / 100);
//     }
// }
// let ten = discountCalci(10);
// console.log(ten(1200));

// Arrays in Js
// let arr = [12, 13, 14, 12, 4, 2, "anuj"];
// let arrayNew = new Array(1, 2, 3, 4, 5);
// console.log(arr[3], arr[2]);
// arr[1] = 75;

// Methods in Array 
let arr = [1, 2, 3, 17, 19, 20, 31, 21, 4, 5, 6, 7, 8];
// arr.push(23); // array ke end me value daalne ke liye ham push ka use karte hai jo array ki last value par point karta hai.
// arr.pop(); // pop method ka use last element ko remove karne ke liye kiya jaata hai array of js me
// arr.shift(); // pop ka ulta hota hai ye value jo hai samne se hatata hai array ke in js.
// arr.unshift(5); // ye array ke starting me value ko add karta hai.
// arr.splice(2, 2); // ye values nikalta hai actual array me se index number se leke kitne values nikalna hai (index number, kitni values);
// let newArr = arr.slice(2,5); // ye ek new array banata hai jisme index se leke kis index tak ke phle values ko hta deta hai;
// arr.sort(function (a, b) { // sort method ka use kiya jaata hai array ki sort karne ke liye isme increasing order ke liye a-b and decrising ke liye b-a ka use hota hai mtlb ki parameters ka use okay.
//     return b - a;
// })

