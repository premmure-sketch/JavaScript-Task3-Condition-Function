
// SECTION 1 – If / If Else

// 1 Create a variable num = 15. If number is greater than 10 print 'Number is big'

let num = 15;
if (num > 10) {
    console.log("Number is big");
}
else {
    console.log("Number is small");
}

// 2 Create a variable age = 20. Check if the person is eligible to vote

let age = 20;
if (age >= 18) {
    console.log("Eligible to vote");
}
else {
    console.log("Not eligible to vote");
 }

// 3 Create a variable temperature. If temperature > 30 print 'Hot' else print 'Cool'

let temperature = 40;
if (temperature > 30) {
    console.log("Hot");
} 
else {
    console.log("Cool");
}

// 4 Check if a number is positive or negative

let number = -7;
if (number >= 0) {
    console.log("Positive");
} 
else {
    console.log("Negative");
}

// 5 Check if a number is even or odd using if else

let n = 6;
if (n % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}


// ***************************************************************

// SECTION 2 – Else If

// 1 Create a variable marks. 90+ Grade A, 70+ Grade B, 50+ Grade C, Below 50 Fail

let marks = 78;

if (marks >= 90) {
    console.log("Grade A");
} 
else if (marks >= 70) {
    console.log("Grade B");
}
 else if (marks >= 50) {
    console.log("Grade C");
} 
else {
    console.log("Fail");
}

// 2 Create variable hour. Print Morning / Afternoon / Evening / Night message

let hour = ;

if (hour < 21) {
    console.log(" Good Morning");
} 
else if (hour < 16) {
    console.log(" Good Afternoon");
} 
else if (hour < 20) {
    console.log("Good Evening");
} 
else {
    console.log("Good Night");
}

// 3 Check if a number is 0, positive, or negative

let numCheck = 0;

if (numCheck > 0) {
    console.log("Positive");
} 
else if (numCheck < 0) {
    console.log("Negative");
} 
else {
    console.log("Zero");
}

// 4 Create variable score. If score ³ 100 Winner, 50–99 Good, Below 50 Try again

let score = 90;

if (score >= 100) {
    console.log("Winner");
} 
else if (score >= 50 && score <= 99) {
    console.log("Good");
} 
else {
    console.log("Try Again");
}

// 5 Create a program to check largest among 3 numbers

let a = 30;
let b = 15;
let c = 45;

if (a > b && a > c) {
    console.log("A is Largest");
} 
else if (b > a && b > c) {
    console.log("B is Largest");
} 
else {
    console.log("C is Largest");
}


// ***************************************************************

// SECTION 3 – Switch

// 1 Create variable day = 1. Print day name using switch

let day = 5;

switch (day) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid Day");
}

// 2 Create variable trafficLight. Red Stop, Yellow Ready, Green Go

let trafficLight = "Yellow";

switch (trafficLight) {
    case "Red":
        console.log("Stop");
        break;
    case "Yellow":
        console.log("Ready");
        break;
    case "Green":
        console.log("Go");
        break;
}

// 3 Create variable month. Print season name using switch

let month = 6;

switch (month) {
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Summer");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Rainy");
        break;
    default:
        console.log("Autumn");
}

// 4 Create variable role. Admin / User / Guest message

let role = "Admin";

switch (role) {
    case "Admin":
        console.log("Full Access");
        break;
    case "User":
        console.log("Limited Access");
        break;
    case "Guest":
        console.log("View Only");
        break;
}

// 5 Create variable grade. Print performance message using switch

let grade = "B";

switch (grade) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Good");
        break;
    case "C":
        console.log("Average");
        break;
}


// ........................................................................

// SECTION 4 – For Loop

// 1 Print numbers 1 to 10

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// 2 Print numbers 10 to 1

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// 3 Print even numbers from 1 to 20

for (let i = 2; i <= 20; i++) {
    if (i % 2 == 0) {
    console.log(i);
    }
}

// 4 Print odd numbers from 1 to 20

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
    console.log(i);
    }
}

// 5 Print multiplication table of 5

for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}


// **************************************************************

// SECTION 5 – While Loop

// 1 Print numbers 1 to 5 using while

let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}

// 2 Print numbers 5 to 1 using while

let j = 5;
while (j >= 1) {
    console.log(j);
    j--;
}

// 3 Print even numbers from 1 to 10 using while

let b = 2;
while (b <= 10) {
    if (b % 2 === 0) {
    console.log(b);
    }
    b++;
}

// 4 Print sum of numbers from 1 to 10

let sum = 0;
let p = 1;

while (p <= 10) {
    sum = sum + p;
    p++;
}

console.log("Sum:", sum);

// 5 Print square of numbers 1 to 5

let A = 1;

while (A <= 5) {
    console.log(A * l);
    A++;
}


// *********************************************************************

// SECTION 6 – Do While

// 1 Print numbers 1 to 5 using do while

let d = 1;

do {
    console.log(d);
    d++;
}
 while (d <= 5);

// 2 Print numbers 5 to 1 using do while

let r = 5;

do {
    console.logr);
    r--;
} 
while (r >= 1);

// 3 Print multiples of 3 up to 30

let o = 3;

do {
    console.log(o);
    o = o + 3;
} 
while (o <= 30);

// 4 Print numbers divisible by 4 from 1 to 20

let x = 4;

do {
    if (x % 4 === 0) {
    console.log(f);
}
x++;
}
 while (x <= 20);
 
// 5 Print numbers until value reaches 10

let val = 1;

do {
    console.log(val);
    val++;
} 
while (val <= 10);


// ****************************************************************

// SECTION 7 – For Of

// 1 Create string 'javascript' and print each character

let str = "javascript";

for (let ch of str) {
    console.log(ch);
}

// 2 Create array ['apple','banana','orange'] and print each fruit
let fruits = ["apple", "banana", "orange"];

for (let fruit of fruits) {
    console.log(fruit);
}

// 3 Count number of characters in string using for of

let text = "welcome";
let count = 0;

for (let ch of text) {
    count++;
}

console.log("Total Characters:", count);

// 4 Print only vowels from a string

let word = "javascript";

for (let ch of word) {
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
        console.log(ch);
    }
}

// 5 Print sum of numbers from an array [10,20,30]

let arr = [10, 20, 30];
let total = 0;

for (let num1 of arr) {
    total = total + num1;
}

console.log("Sum:", total);


// *******************************************************************

// SECTION 8 – For In (Object)

// 1 Create object student with name, age, department. Print all values

let student = {
    name: "Prem",
    age: 30,
    department: "IT"
};

for (let key in student) {
    console.log(student[key]);
}

// 2 Print all keys of an object using for in

for (let key in student) {
    console.log(key);
}

// 3 Print key and value together

for (let key in student) {
    console.log(key + " : " + student[key]);
}


// ****************************************************************

// SECTION 9 – Functions

// 1 Create function add(a,b) and return addition

function add(a, b) {
    return a + b;
}

console.log(add(7, 5));

// 2 Create function square(num) and return square of number

function square(num) {
    return num * num;
}

console.log(square(4));



// ****************--------------*************-------------****************------------