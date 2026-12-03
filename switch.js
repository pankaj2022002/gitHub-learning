const operator='+';
const a=20,b=30;
var sum;

switch(operator){
    case'+':
        sum=a+b;
        break;
    case'-':
        sum=a-b;
        break;
    case'*':
        sum=a*b;
        break;
    case'/':
		if(b==0){
			console.log("denominator never be zero")
			break;
		}
        sum=a/b;
        break;
    default:
        console.log("invalideoperation");

}
console.log(sum);