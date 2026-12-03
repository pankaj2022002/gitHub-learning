// function declaration without parameter
function greed(){
    console.log("hello pankaj");
}

//function call
greed();

//function declaration with parameter
function Add(a,b){
    sum=a+b;
    console.log("sum: ",sum);   
}

//function call
Add(23,12);

function greed1(greed){
    console.log("hello welcome",greed);
}
greed1("Pankaj kumar maurya");

//function return value
function mult(a,b){
    let mult=a*b;
    return mult;
}

let c=10,d=24;
let result= mult(c,d);
console.log(result);

console.log(mult(28,12));

//function as avariable or Function Expression
//when we use function as variable than function declaration first
let sub=function(a,b) {
    let subt=a-b;
    return subt;
}
//function call
console.log(sub(23,12));
console.log(sub(27,2)); 
console.log(sub(43,72));
//if fuction call  write first then error is: Cannot access 'sub' before initialization
// let sub=function(a,b) {
//     let subt=a-b;
//     return subt;
// }