// Q1. Count vowels in a string
let str = "Hii I am Harsh Kumar";
let cnt = 0;
for(let i=0;i<str.length;i++){
    if(str[i].toLowerCase()=="a" || 
    str[i].toLowerCase()=="e" || 
    str[i].toLowerCase()=="i" || 
    str[i].toLowerCase()=="o" || 
    str[i].toLowerCase()=="u"){
        cnt++;
    }
}
console.log(`total number of vowels are = ${cnt}`);

// Q2. Check palindrome
let str1  = "moom";
let str2 = "ravi";
function isPalindrom(str){
    let i = 0;
    let j = str.length-1;
    while(i<j){
        if(str[i]!=str[j]) return false;
        i++;
        j--;
    }
    return true;
}
console.log(isPalindrom(str1));
console.log(isPalindrom(str2));

// Q3. Find largest number in array
let arr  = [];
for(let i=0;i<10;i++){
    arr.push(Math.floor(Math.random()*(100-1)+1));
}
console.log(arr);
function largestNumber(arr){
    let largest  = -1;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>largest){
            largest = arr[i];
        }
    }
    return largest;
}
console.log("Largest Number in the array = ",largestNumber(arr));

// Q4. Remove duplicate elements
let arr1 = [4, 63, 91, 81, 78,78, 86, 39, 89, 39]
let ans = [];
for(let i=0;i<arr1.length;i++){
    if(!ans.includes(arr1[i])){
        ans.push(arr1[i]);
    }
}
console.log(ans);

// Q5.Capitalize first letter of each word
function captilizeFirstLetter(str){
    let array = str.split(" ");
    let ansarray = [];
    for(let i=0;i<array.length;i++){
        let word = array[i];
        let ans = word.charAt(0).toUpperCase()+ word.slice(1);
        ansarray.push(ans);
    }
    let strAns = ansarray.join(" ");
    return strAns;
}
console.log(captilizeFirstLetter(str));
