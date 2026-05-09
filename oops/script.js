// ================= Class STUDENT =================
class Student {
    constructor(name, roll, marks) {
        this.name = name;
        this.roll = roll;
        this.marks = marks;
    }

    getResult() {
        return this.marks >= 40 ? "Pass" : "Fail";
    }

    display() {
        return `Name: ${this.name}
Roll No: ${this.roll}
Marks: ${this.marks}
Result: ${this.getResult()}`;
    }
}

function studentOutput() {
    let s = new Student(
        document.getElementById("name").value,
        document.getElementById("roll").value,
        parseInt(document.getElementById("marks").value)
    );

    let result = s.display();

    console.log(result);
    alert(result);
    document.getElementById("out1").innerText = result;
}


// ================= Inheritance MANAGER =================
class Employee {
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
}

class Manager extends Employee {
    constructor(id, name, salary, dept) {
        super(id, name, salary);
        this.dept = dept;
    }

    display() {
        return `ID: ${this.id}
Name: ${this.name}
Salary: ${this.salary}
Department: ${this.dept}`;
    }
}

function managerOutput() {
    let m = new Manager(
        document.getElementById("eid").value,
        document.getElementById("ename").value,
        document.getElementById("sal").value,
        document.getElementById("dept").value
    );

    let result = m.display();

    console.log(result);
    alert(result);
    document.getElementById("out2").innerText = result;
}


// ================= Encapsulation BANK =================
class Bank {
    #balance = 0;

    deposit(a) {
        this.#balance += a;
        return "Deposited: " + a;
    }

    withdraw(a) {
        if (a > this.#balance) {
            return "Insufficient Balance";
        }
        this.#balance -= a;
        return "Withdrawn: " + a;
    }

    getBalance() {
        return "Balance: " + this.#balance;
    }
}

let acc = new Bank();

function deposit() {
    let a = parseInt(document.getElementById("amt").value);
    let res = acc.deposit(a);

    console.log(res);
    alert(res);
    document.getElementById("out3").innerText = res;
}

function withdraw() {
    let a = parseInt(document.getElementById("amt").value);
    let res = acc.withdraw(a);

    console.log(res);
    alert(res);
    document.getElementById("out3").innerText = res;
}

function balance() {
    let res = acc.getBalance();

    console.log(res);
    alert(res);
    document.getElementById("out3").innerText = res;
}


// ================= Constructor CAR =================
class Car {
    constructor(brand, model, price) {
        this.brand = brand;
        this.model = model;
        this.price = price;
    }

    display() {
        return `Brand: ${this.brand}
Model: ${this.model}
Price: ₹${this.price}`;
    }
}

function carOutput() {
    let c = new Car(
        document.getElementById("brand").value,
        document.getElementById("model").value,
        document.getElementById("price").value
    );

    let result = c.display();

    console.log(result);
    alert(result);
    document.getElementById("out4").innerText = result;
}