//Accessing Elements


//console.log(document.body);

// const bgcolor=document.body;
// bgcolor.style.backgroundColor="gray"

// const box1=document.getElementById('box-1');
// console.log(box1);

// const divi=document.getElementsByTagName('div')
// console.log(divi);

// const box=document.getElementsByClassName('box');
// console.log(box);


//Changing Content

const box1=document.getElementById('box-1');
box1.innerHTML="pankaj";

//also write in one line
document.getElementById('box-1').innerHTML="<b><h2>maurya</h2></b>"; //in innerHtml you add some html 

document.getElementById('box-2').innerText="pankaj";  //in innerText you can only change in text

//Changing CSS Using JavaScript
const box3=document.getElementById('box-3');
box3.style.backgroundColor="yellow";
box3.style.color="red";
box3.style.fontSize="25px";
box3.style.borderRadius="50%"

//Changing CSS Using JavaScript
const image=document.getElementById('img')
image.setAttribute("src","image/anime.jpg")

