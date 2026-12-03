//callback hell
console.log("step1")
console.log("step2");
setTimeout(() => {
    console.log("hello pankaj");
    
}, 3000);
console.log("step3");


//hostel management
function getCandies(callback1) {
    setTimeout(() => {
        let candies="🍬🍬🍬"
        console.log("this is candies",candies)
        callback1(candies);
    }, 5000);
}
function takeOver(candies,callback2) {
    setTimeout(() => {
        const key=candies+"🗝️"
    console.log("it is our candies and keys",key);
    callback2(key)
    }, 2000); 
}
function welRes(key,callback3) {
    setTimeout(() => {
        const onboard=key+"🏡"
        console.log("this is over onboarding method",onboard);
        callback3(onboard)
    }, 2000);
}
getCandies((candies)=>{
    takeOver(candies,(key)=>{
        welRes(key,(onboard)=>{
            console.log("Here is you candies and key and welcome to Resturant",onboard);
        })
        
        
    })
});