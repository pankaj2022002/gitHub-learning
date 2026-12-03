//Arrow function without parameter
let greed=()=>{
    console.log("hello Pankaj kumar maurya");
}
greed();

//Arrow fumction with parameter
// let Mult=(a,b,c)=>{
//     return a*b*c;
// }
//also write in short form


let Mult=(a,b,c)=>a*b*c;
console.log(Mult(4,5,6));


//Callback function

let calculater=(a,b,oper)=>{  
    let y= oper(a,b);        //call oper function
    return y;
}
//method 1 naming method
console.log(calculater(2,4,function(n,m){   // call calculater function
    return n+m;
}));



//method 2 anonymous function
const mult=calculater(4,6,function(n,m){    //call calculater function
    return n*m;
})
console.log(mult);

//method arraw
const sub=(m,n)=>m-n
const subt=calculater(10,4,sub)
console.log(subt);

//example
arr=[3,5,7,3,6,-1,-7,-3,4,5,7,8]
const fnegative=(num)=> num<0
const numberIs=arr.find(fnegative)
const indexIs=arr.findIndex(fnegative)
console.log(numberIs);
console.log(indexIs);



