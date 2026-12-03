let firstName="ankit";
let lastName="Murya";
console.log("my name is", firstName, lastName);
let age1=21;
console.log("age", age1);

let num=23;
num=24;
document.write(num)
console.log(num);


let arr=["pankaj","ankit"];
console.log(typeof arr);


const number=3;

switch(number){
    case 1: 
        console.log("case 1");
        break;
    case 2:
        console.log("case 2");
        break;
    case 3:
        console.log("case 3");
        break;
    case 4:
        console.log("case 4");
        break;
    case 5:
        console.log("case 5");
        break;
    default:
        console.log("case default");
        
}

if(true){
    console.log("hello true");
    
}

let fruit=["mango","banana","apple","grapes","lichi"]
fruit.splice(2,2)
console.log(fruit);

let name1=["ankit","pankaj","kasturi","sunit"]
name1.splice(2,1,"jaypraksh","jyoti")
console.log(name1);

let arr1=[5,10,20,30,40]
let result1= arr1.reduce((sum , arr1)=>sum+arr1,0)
console.log(result1);

let students = [
    {
        name: "Rahul",
        age: 22,
        marks: 85
    },

    {
        name: "Amit",
        age: 23,
        marks: 70
    },

    {
        name: "Priya",
        age: 21,
        marks: 95
    }
];

console.log(students);

students.forEach(student=>{
    console.log(student.name);
    
})

let result2= students.filter(student=>student.marks>=80)
console.log(result2);

let name3="pankaj maurya"
console.log(name3.length);
console.log(name3[3]);
console.log(name3[15]);

console.log(name3.charAt(3))
console.log(name3.charAt(15));
 console.log(name3.toUpperCase());
 console.log(name3.trim());
 
let word="welcome to javascript"
console.log(word.slice(4,12));
console.log(word.slice(-6,-2));

let name4="pankaj ankit kasturi sunita jayprakash"
console.log(name4.split(" "));

let name5="Rahul"
name5="B"+name5.slice(1)
console.log(name5);


let time=new Date()
console.log(time.getFullYear() +" "+ time.getMonth()+" "+ time.getDate());

let today = new Date();
console.log( today.getFullYear()+"/"+today.getMonth()+"/"+today.getDate());

let date=new Date();
date.setDate(20)
console.log(date);


for(let i=1; i<=3; i++){
    let pattern=""
    for(let j=1; j<=i; j++){
        pattern+="* *"
    }
    console.log(pattern);
    
}

for(let i=1; i<=3; i++){
    pattern=""
    for(let j=1; j<=i; j++){
        pattern+=j+" "
    }
    console.log(pattern);
    
}

let age3 = 16;

if (age3 < 18) {
    console.warn("You are under 18");
}

const num2=34;
num2=14;
console.log(num2);
//give error because num2 is constant

