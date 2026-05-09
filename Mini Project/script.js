//===== STUDENT REGISTRATION VALIDATION =====//

function register() {

    try {
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();

        let msg = document.getElementById("message");

        if (name === "" || email === "" || password === "") {
            throw "All fields are required!";
        }

        let namePattern = /^[A-Za-z ]+$/;

        if (!namePattern.test(name)) {
            throw "Invalid Name (Only letters allowed)";
        }

        let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

        if (!emailPattern.test(email)) {
            throw "Invalid Email Format";
        }

        let passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (!passPattern.test(password)) {
            throw "Weak Password (Use 8+ chars, A-Z, a-z, 0-9, special char)";
        }

        let successMsg = "Registration Successful!";

        console.log(successMsg);
        alert(successMsg);

        msg.innerText = successMsg;
        msg.className = "msg success";

    } catch (error) {

        console.log("Error:", error);
        alert(error);

        let msg = document.getElementById("message");
        msg.innerText = error;
        msg.className = "msg error";
    }
}