// build calculator from scratch


// function to type numbers
function one() {
    value = document.getElementById("value").value += 1;
}

function two() {
    value = document.getElementById("value").value += 2;
}

function three() {
    value = document.getElementById("value").value += 3;
}

function four() {
    value = document.getElementById("value").value += 4;
}

function five() {
    value = document.getElementById("value").value += 5;
}

function six() {
    value = document.getElementById("value").value += 6;
}

function seven() {
    value = document.getElementById("value").value += 7;
}

function eight() {
    value = document.getElementById("value").value += 8;
}

function nine() {
    value = document.getElementById("value").value += 9;
}



// mathmatical expressions
function add() {
    value = document.getElementById("value").value += "+";
}

function subtract() {
    value = document.getElementById("value").value += "-";
}   

function multiply() {
    value = document.getElementById("value").value += "*";
}   

function devide() {
    value = document.getElementById("value").value += "/";
}   

function percentMul() {
    value = document.getElementById("value").value += "%";
}   

function point() {
    value = document.getElementById("value").value += ".";
}   


// clear the input value
function clearInput() {
    document.getElementById("value").value = "";
    // remove the enterd value in input, and make it empty again
}

// function squareRoot() {

//     expResult = document.getElementById("value").value
//     Math.sqrt(expResult)
    

// }



// calculate the result of the expression using eval function
function result() {
    // eval function helps us to calculate the mathematical expression, 
    pasuxi = document.getElementById("value").value;
    document.getElementById("value").value = eval(pasuxi);

}
// we built simple calculator 

// next we will add the Math builtin object
// sqrt, pow and so on






