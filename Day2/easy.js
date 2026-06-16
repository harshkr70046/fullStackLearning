// Q1.Find sum of array
let arr = [1,2,3,4,5,6];
function sumofarrayElement(arr){
    let sum =  arr.reduce((acc,curr)=> acc+curr,0)
    return sum;
}
console.log(sumofarrayElement(arr));

// Q2.Find average of array
function average(arr){
    let sum = sumofarrayElement(arr);
    let len = arr.length;
    let avg = sum/len;
    return avg;
}
console.log(average(arr));
// Q3. Count even numbers
function evenNumber(arr){
    let evendata = arr.filter(i=>i%2===0)
    return evendata;
}
console.log(evenNumber(arr));
// Q4 . Find smallest number
function smallestNumber(arr){
    let s = arr[0];
    for(let i=1;i<arr.length;i++){
        if(s>arr[i]){
            s = arr[i];
        }
    }
    return s;
}
console.log(smallestNumber(arr));
// Q5. Reverse an array
function reverse(arr){
    let i = 0;
    let j = arr.length-1;
    while(i<j){
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
        j--;
    }
    return arr;
}
console.log(reverse(arr));