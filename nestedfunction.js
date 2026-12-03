function outer_2() {
  let message = "Hello";

  function inner_2() {
    console.log(message);
  }

  inner_2();    //call inner_2 function
}

outer_2();  //call outer_2 function



function outer_1(x){
    let y=x;
    function inner_1(z){
        let square=z*z;
        return square
    }
    console.log(inner_1(y));
     
}
outer_1(8);




function outer(x,y) {
    let a=inner(x);
    let b=inner(y);
    function inner(z) {
        return z*z
    }
    return a+b;
}
console.log(outer(3,6));



//closure function
function outer1(x) {
   let count=x;
    return function inner1() {
        let squ=count*count
        count++;
        console.log("hello", squ);
        
    };
    
}
let countNum= outer1(5);
countNum();
countNum();
countNum();
let countNum2=outer1(16);
countNum2();
countNum2();



//Private Variables using Nested Functions
function bankAcount(){
    let balance=1000;
    let count=0;
    return function deposite(amount){
        balance+=amount;
        count++;
        console.log(count,balance);
        
    }
}
let account=bankAcount();
account(500);
account(500);
account(800);
account(-500)