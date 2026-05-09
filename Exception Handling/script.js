//Divide
function runDivide() {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let out = document.getElementById("out1");

    try {
        if (b === 0) throw "Cannot divide by zero";

        let result = a / b;

        console.log("Result:", result);
        alert("Result: " + result);
        out.innerText = "Result: " + result;
        out.classList.remove("error");

    } catch (e) {
        console.log("Error:", e);
        alert("Error: " + e);
        out.innerText = e;
        out.classList.add("error");
    }
}

//Age Check
function runAge() {
    let age = parseInt(document.getElementById("age").value);
    let out = document.getElementById("out2");

    try {
        if (age < 18) throw "Not Eligible";

        console.log("Age: Eligible to Vote");
        alert("Eligible to Vote");
        out.innerText = "Eligible to Vote";
        out.classList.remove("error");

    } catch (e) {
        console.log("Age:", e);
        alert(e);
        out.innerText = e;
        out.classList.add("error");
    }
}

//Username
function runUsername() {
    let u = document.getElementById("username").value;
    let out = document.getElementById("out3");

    try {
        if (u.length < 5) throw "Invalid Username (min 5 chars)";

        console.log("Username: Valid Username");
        alert("Valid Username");
        out.innerText = "Valid Username";
        out.classList.remove("error");

    } catch (e) {
        console.log("Username:", e);
        alert(e);
        out.innerText = e;
        out.classList.add("error");
    }
}

//Calculator Add
function runAdd() {
    let a = document.getElementById("c1").value;
    let b = document.getElementById("c2").value;
    let out = document.getElementById("out4");

    try {
        if (a === "" || b === "" || isNaN(a) || isNaN(b))
            throw "Invalid Input";

        let sum = parseFloat(a) + parseFloat(b);

        console.log("Sum:", sum);
        alert("Sum: " + sum);
        out.innerText = "Sum: " + sum;
        out.classList.remove("error");

    } catch (e) {
        console.log("Error:", e);
        alert(e);
        out.innerText = e;
        out.classList.add("error");
    }
}

//Calculator Divide
function runDivideCalc() {
    let a = document.getElementById("c1").value;
    let b = document.getElementById("c2").value;
    let out = document.getElementById("out4");

    try {
        if (a === "" || b === "" || isNaN(a) || isNaN(b))
            throw "Invalid Input";

        if (parseFloat(b) === 0)
            throw "Divide by zero";

        let result = parseFloat(a) / parseFloat(b);

        console.log("Division:", result);
        alert("Result: " + result);
        out.innerText = "Result: " + result;
        out.classList.remove("error");

    } catch (e) {
        console.log("Error:", e);
        alert(e);
        out.innerText = e;
        out.classList.add("error");
    }
}