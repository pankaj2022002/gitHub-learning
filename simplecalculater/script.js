document.getElementById('btn').addEventListener('click',function(){
    let fnumber=Number(document.getElementById('first').value)
    let snumber=Number(document.getElementById('second').value)
    let sum=fnumber+snumber;
    document.getElementById("result").innerHTML = sum;    
})