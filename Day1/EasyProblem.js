// Q1. Swap two variables
let a = 5;
let b = 10;
let temp;
temp = a;
a = b;
b = temp;
console.log(`new value of a = ${a}\nnew value of b = ${b}`);

// Q2. Generate random number between 1-100
let number = Math.floor(Math.random()*(100-1)+1);
console.log(number);

// Q3. Check even or odd
// We are using rendom number;
if(number%2==0) console.log("Even Number");
else console.log("Odd Number")

// Q4.Convert Celsius to Fahrenheit
// formula °F = °C × (9/5) + 32 
let c = 30;
let f = c*(9/5)+32;
console.log(f);

// Q5. Reverse a string
let str = "Hii I am Harsh Kumar";
let arr = str.split("");
let i = 0;
let j = arr.length-1;
while(i<j){
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
    i++;
    j--;
}
str = arr.join("");
console.log(str);