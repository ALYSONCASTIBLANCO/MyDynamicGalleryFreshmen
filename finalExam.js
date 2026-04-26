/*To access to the DOM, we need to use the document object. 
We can create a variable to store it and then use it 
to access to the elements we want.*/
let d=document;
/*Now we can use the variable d to access to the elements we want.
In this case, we want to access to the box, the counter, 
the decrease button and the increase button. 
We can use the getElementById method to access to them and store 
them in variables.*/
$box=d.getElementById("box");
$counter=d.getElementById("counter");
$decrease=d.getElementById("decrease");
$increase=d.getElementById("increase");
/*Now, we can create the event listeners for the buttons.
We can use the addEventListener method to add the event listeners 
to the buttons. We will listen for the click event and then we will
create a function to increase or decrease the counter and change the 
color of the box.*/
$increase.addEventListener("click", increaseCounter);
$decrease.addEventListener("click", decreaseCounter);
/*Function for increasing the counter.*/
function increaseCounter(){
    //First, we need to get the current value of the counter 
    // and convert it to a number.
    let count=Number($counter.textContent);
    //Then, we need to increase the counter by 1.
    count=count+1;
    //Now, we will update the counter in the DOM with the new value.
    $counter.textContent=count;
    changeColor(count);

}
/*Function for decreasing the counter.*/
function decreaseCounter(){
    //First, we need to get the current value of the counter 
    // and convert it to a number.
    let count=Number($counter.textContent);
    //Then, we need to decrease the counter by 1.
    count=count-1;
    //Now, we will update the counter in the DOM with the new value.
    $counter.textContent=count;
    changeColor(count);

}
//Function to change the color of the box depending on the value 
// of the counter.
function changeColor(count){
    //If the counter is even, we will change the color 
    // of the box to olive.
    if(count%2===0){
        $box.style.backgroundColor="olive";
    }
    //If the counter is odd, we will change the color 
    // of the box to purple.
    else{
        $box.style.backgroundColor="purple";
    } 
}

//One additional challenge for extra points in the exam: How can I avoid
// that the counter goes below 0?