// Email Validation
function checkEmail() {
    let email = document.getElementById("email").value;
    let out = document.getElementById("out1");

    let pattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (pattern.test(email)) {
        console.log("Valid Email");
        alert("Valid Email");
        out.innerText = "Valid Email";
        out.classList.remove("error");
    } else {
        console.log("Invalid Email");
        alert("Invalid Email");
        out.innerText = "Invalid Email";
        out.classList.add("error");
    }
}


// Password Validation
function checkPassword() {
    let pass = document.getElementById("password").value;
    let out = document.getElementById("out2");

    let pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (pattern.test(pass)) {
        console.log("Strong Password");
        alert("Strong Password");
        out.innerText = "Strong Password";
        out.classList.remove("error");
    } else {
        console.log("Weak Password");
        alert("Weak Password");
        out.innerText = "Weak Password";
        out.classList.add("error");
    }
}


// Mobile Validation
function checkMobile() {
    let mobile = document.getElementById("mobile").value;
    let out = document.getElementById("out3");

    let pattern = /^[6-9]\d{9}$/;

    if (pattern.test(mobile)) {
        console.log("Valid Mobile Number");
        alert("Valid Mobile Number");
        out.innerText = "Valid Mobile Number";
        out.classList.remove("error");
    } else {
        console.log("Invalid Mobile Number");
        alert("Invalid Mobile Number");
        out.innerText = "Invalid Mobile Number";
        out.classList.add("error");
    }
}


// Extract Numbers
function extractNumbers() {
    let str = document.getElementById("text1").value;
    let out = document.getElementById("out4");

    let result = str.match(/\d+/g);

    console.log("Extracted Numbers:", result);
    alert("Numbers: " + result);

    out.innerText = "Numbers: " + result;
}


// Replace Spaces
function replaceSpaces() {
    let str = document.getElementById("text2").value;
    let out = document.getElementById("out5");

    let result = str.replace(/\s+/g, "*");

    console.log("Updated String:", result);
    alert("Updated: " + result);

    out.innerText = result;
}