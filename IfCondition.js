// if condition
const age=28;
if(age>=18){
    console.log("you are eligiable for vote");
}
// if-else condition
const name="pankaj"

if(name=="pankaj"){
    console.log("hello ankit");
}
else {
    console.log("hello pankaj");
}

//nest if-else
const a=50,b=30,c=40;
if(a>b){
    if(a>c){
        console.log("A is greatest number");
    }
    else{
        console.log("C is greatest");
    }
}
else{
    if(b>c){
        console.log("B is greater");
    }
    else{
        console.log("C is greater");
    }
}


//if -else
const marks=85;
if(100<marks>90){
    console.log("A+");
}
else if(marks>80){
    console.log("B");
}
else if(marks>70){
    console.log("C");
}
else{
    console.log("Fail");
}

//ternary operation
//condition?true:false;
const number=85;
number>65 ? console.log("pass") : console.log("fail");