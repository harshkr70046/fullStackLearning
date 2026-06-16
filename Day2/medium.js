// Q1.Remove duplicates using Set
let arr = [1,3,200,4,4,9,10,10,30,100];
function removeDuplicate(arr){
    let s = new Set(arr);
    return s;
}
console.log(removeDuplicate(arr));

// Q2. Find second largest element
function findSecondLargest(arr){
    let larg = -1;
    let second = -1;
    for(let i=0;i<arr.length;i++){
        if(larg<arr[i]){
            second = larg;
            larg = arr[i];
        }
        if(arr[i]<larg && arr[i]>second){
            second = arr[i];
        }
    }
    return second;
}
console.log(findSecondLargest(arr));

// Q3.Group even and odd numbers
function groupevenodd(arr){
    let even = arr.filter(i=>i%2===0);
    let odd = arr.filter(i=>i%2!==0);
    let ans = [];
    for(let i = 0;i<even.length;i++){
        ans.push(even[i]);
    }
    for(let i = 0;i<odd.length;i++){
        ans.push(odd[i]);
    }
    return ans;
}
console.log(groupevenodd(arr));
// Q4 . Count frequency of elements
function countFreq(arr){
    let map = new Map();
    for(let i=0;i<arr.length;i++){
        if(!map.has(arr[i])){
            map.set(arr[i],1)
        }
        else{
            map.set(arr[i],map.get(arr[i])+1);
        }
    }
    return map;
}
console.log(countFreq(arr));
// Q5.Merge two objects
let user1 = {
    name:"Harsh",
    age:23
}
let user2 = {
    name1:"Ravi",
    age1:20
}
const merged = { ...user1, ...user2 };
console.log(merged);

// Q6.Using map(), create square of every number.
let arr1 = [ 200,   4, 4, 10, 10,30, 100, 10,  3,  9]
console.log(arr1.map((i=>i*i)))
//Q7 Using filter(), get numbers greater than 50.
console.log(arr.filter((i=>i>50)))
// Q8.Using reduce(), find maximum element.
console.log(arr.reduce((maxi,curr)=>{
    return maxi > curr ? maxi : curr
}))
// Q9.Using find(), find first odd number.
console.log(arr1.find(a=>{
    return a%2!==0
}))