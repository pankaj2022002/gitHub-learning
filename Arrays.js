 let arr=[20,30,40,50];
 console.log(arr);
// // console.log(arr[2]);
// // for(let i=0; i<arr.length; i++){
// //     console.log(arr[i]);
    
// // }

// arr.push(60); //add at end
// arr.unshift(10); //add at beginning

// arr.forEach(ele=> console.log(ele));  //iteration

// for(let value of arr){      //iteration
//     console.log(value);
    
// }

// //searching index
// console.log(arr.indexOf(40));
// console.log(arr.indexOf(70));

let arr2=new Array(23,11,45,12);     //also array create like this
arr2.sort();
arr2.forEach(ele => console.log(ele));  

let arr1=arr2.map(x=>x*2);           //modify the array
//arr1.forEach(ele => console.log(ele));

let result=arr1.filter(x=>x<100);          // filter
//result.forEach(ele => console.log(ele));

let arr3=[2,4,6,8,10,12,14,16,18,20];
console.log(arr3.slice(4,8));   //it include 4 index but exclude 8 index

console.log(arr3.splice(5,3));  

console.log(arr3.reverse());

