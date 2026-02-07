/*addition*/
function addition(){
    let a = Number(document.getElementById("first-number").value);
    let b = Number(document.getElementById("second-number").value);
    let result = a + b;

    document.getElementById("output").innerHTML = String(result);

    /*make negative answers red*/
    if (result < 0){
        document.getElementById("output").style.color = "red";
    } else {
        document.getElementById("output").style.color = "midnightblue";
    }
}

/*subtract second number from first*/
function subtraction(){
    let a = Number(document.getElementById("first-number").value);
    let b = Number(document.getElementById("second-number").value);
    let result = a - b;

    document.getElementById("output").innerHTML = String(result);

    if (result < 0){
        document.getElementById("output").style.color = "red";
    } else {
        document.getElementById("output").style.color = "midnightblue";
    }
}

/*multiply the two inputs*/
function multiplication(){
    let a = Number(document.getElementById("first-number").value);
    let b = Number(document.getElementById("second-number").value);
    let result = a * b;

    document.getElementById("output").innerHTML = String(result);

    if (result < 0){
        document.getElementById("output").style.color = "red";
    } else {
        document.getElementById("output").style.color = "midnightblue";
    }
}

/*divide first number by second*/
function division(){
    let a = Number(document.getElementById("first-number").value);
    let b = Number(document.getElementById("second-number").value);
    let result = a / b;

    document.getElementById("output").innerHTML = String(result);

    if (result < 0){
        document.getElementById("output").style.color = "red";
    } else {
        document.getElementById("output").style.color = "midnightblue";
    }
}

/* raised a to the power of b. MUST use a for loop. ) */
function power(){
    let a = Number(document.getElementById("first-number").value);
    let b = Number(document.getElementById("second-number").value);

    let result = 1;

    for (let i = 0; i < b; i++){
        result = result * a;
    }

    document.getElementById("output").innerHTML = String(result);

    /*handle invalid input*/
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        document.getElementById("output").innerHTML = "NaN";
        document.getElementById("output").style.color = "red";
        return;
    }

    if (result < 0){
        document.getElementById("output").style.color = "red";
    } else {
        document.getElementById("output").style.color = "midnightblue";
    }
}

/*clears both inputs and resets output*/
function clearCalc(){
    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    document.getElementById("output").innerHTML = "";
    document.getElementById("output").style.color = "midnightblue";
}
