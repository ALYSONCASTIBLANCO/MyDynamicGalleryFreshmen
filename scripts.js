//This is the command to print messages
console.log("Hello world");
console.log(2+2);
console.log(3-2);
console.log(34*7);
console.log(30/6);
//Variables on JavaScript
//Constants: Values that won't change
const number=10;
//How to represent a variable that will change
let myScore=96.45;
//String variables
let name="Joselito";
let address="False street 123";
//Do a program that, receiving a radius value, 
// can calculate the sphere volume.
//4/3 pi and radius raised to 3
//4/3*pi*radius^3
const pi=3.141592;
//let radius=prompt("Please type the radius value: ");
//let V=(4/3)*pi*(radius**3);
//console.log(V);
/*Do a program that, receiving one number, 
can determine if is positive, negative or zero.*/
let num=prompt("Please type a number: ");
if(num>0){
    alert("The number is positive");
}
else if(num<0){
    alert("The number is negative");
}
else{
    alert("The number is zero");
}
/*For statement*/
let i=0;
for(i=1;i<=10;i=i+1){
    console.log(i);
}
/*While statement*/
let j=1;
while(j<=10){
    console.log(j);
    j=j+1;
}