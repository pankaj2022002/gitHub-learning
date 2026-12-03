//Creating a Promise
// const ticket = new Promise(function (resolve, reject) {
//     const isboard = false
//     if (isboard) {
//         resolve("you are eligible for going");
//     }
//     else {
//         reject("not eligible for going");
//     }
// })
// //Consuming a Promise or calling a promise
// ticket.then((data) => {
//     console.log("hurreeee! ", data);

// }).catch((data) => {
//     console.log("Oh noooo! ", data)
// }).finally(() => {
//     console.log("always execute statement true or false");

// })


// resturent management
function getcandies() {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            const candies="🍬🍬"
            resolve(candies)
        }, 3000);
    })
} 
function getkeys(candies){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            const keys=candies+"🗝️🗝️";
            resolve(keys)
            //reject("keys are not found")
        }, 3000);
    })
}
function onboards(keys){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            const onboard=keys+"🏡🏡";
           // resolve(onboard)
           reject("room is not available")
        }, 3000);
    })
}

// getcandies()
// .then((candies)=>{
//     console.log("here is a candies",candies);
//     return getkeys(candies);
// })
// .then((keys)=>{
//     console.log("take your keys and candies",keys);
//     return onboards(keys);
// })
// .then((onboard)=>{
//     console.log("welecome to resturent",onboard);
    
// })
// .catch((err)=>{
//     console.log("error occures :", err);
// })
// .finally(()=>{
//     console.log("thank you for enter in resturent");
    
// })

//anync-await
async function resturent() {
    try{
        const candy=await getcandies()
    console.log("here is a candies",candy);

    const key=await getkeys(candy)
    console.log("take your keys and candies",key)

    const onboarded=await onboards(key)
    console.log("welecome to resturent",onboarded)
    }
    catch(err)
      {
        console.log("error occures",err)
        
      }
    finally{
        console.log("thank you for coming");
        
    }
}
resturent();