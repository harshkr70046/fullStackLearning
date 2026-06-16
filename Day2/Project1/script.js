// Student Management System
// Store students as objects:
// Implement:
// Add student
// Delete student
// Update student
// Find topper
// Calculate average marks
const students = [
    {id:1,name:"Harsh",marks:95},
    {id:2,name:"Ravi",marks:78}
];
function Add(id,str1,num){
    students.push({id:id,name:str1,marks:num})
}
function Deletestudent(id){
    students.splice(id-1);
}
function Updatestudent(id,str,marks){
    students[id-1].name = str;
    students[id-1].marks = marks;
}
function Findtopper(students){
    let maxi = -1;
    let ans;
    for(let i=0;i<students.length;i++){
        if(students[i].marks>maxi){
            maxi = students[i].marks
            ans = students[i];
        }
    }
    return ans;
}
function Calculateaveragemarks(students){
    let sum = 0;
    for(let i=0;i<students.length;i++){
        sum+=students[i].marks;
    }
    let avg = sum/students.length;
    return Math.floor(avg);
}
Add(3,"Aman",78)
Updatestudent(2,"Ravi Kumar",50)
console.log(Findtopper(students))
console.log(Calculateaveragemarks(students))
// Deletestudent(1);
console.log(students)