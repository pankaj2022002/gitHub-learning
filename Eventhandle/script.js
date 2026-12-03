// function clickme(){
//     console.log("thank you for clicking");
//     const ch=document.getElementById('box-2');
//     ch.style.backgroundColor="blue";
    
// }
// function mousemove1(){
//     console.log("mouse move on it");
//     const move=document.getElementById('box-3')
//     move.style.backgroundColor="red";
// }


//add Event Listener

const box1 = document.getElementById('box-1');
box1.addEventListener('click', function() {
    // Check if it is already a circle
    if (this.style.borderRadius === "50%") {
        // Change it back to a square
        this.style.backgroundColor = "";       // Resets to original CSS
        this.style.border = "";                // Resets to original CSS
        this.style.borderRadius = "0%";        // Makes it a square
    } else {
        // Change it to a red circle
        this.style.backgroundColor = "red";  
        this.style.border = "yellow solid 4px"; 
        this.style.borderRadius = "50%";
    }
});
//also write
document.getElementById('box-2')
.addEventListener('click',function(){
    this.style.backgroundColor="yellow"
    this.innerHTML="pankaj"
    this.style.border = "none";
})

document.getElementById('mybutton')
        .addEventListener('mousemove', function() {
            document.getElementById('heading').innerHTML="hello pankaj";
        });


