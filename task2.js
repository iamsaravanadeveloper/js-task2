// 1. Variables – Student Details

const studentName="Saravana Kumar"
let age=20
var course="M.Sc Computer Science"
let mark=460

console.log("Student Name: "+studentName)
console.log("Age: "+age)
console.log("Course: "+course)
console.log("Mark: "+mark)

// 2. User Input

const user_name=prompt("Enter Your Name")
let u_age =prompt("Enter Your Age")
console.log(user_name)
alert(user_name + " is " + u_age + " years old.")


// 3. Data Types
let myString = "Hello, World!"
let myNumber = 42
let myBoolean = true
let myUndefined;
let myNull = null
console.log("Value: " + myString + ", Type: " + typeof myString)
console.log("Value: " + myNumber + ", Type: " + typeof myNumber)
console.log("Value: " + myBoolean + ", Type: " + typeof myBoolean)
console.log("Value: " + myUndefined + ", Type: " + typeof myUndefined)
console.log("Value: " + myNull + ", Type: " + typeof myNull)


// 4. Array – Shopping List

let shoppingList = ["Shirt", "Pant", "Shoes", "Watch", "Bag", "Cap"]
console.log("First Product: " + shoppingList[0])
console.log("Third Product: " + shoppingList[2])
console.log("Last Product: " + shoppingList[shoppingList.length - 1])
console.log("Complete Array: " + shoppingList)

// 5. Object – Employee Details

let employee = {
    name: "Saravana Kumar",
    age: 22,
    role: "Web Developer",
    salary: 40000
};
console.log("Employee Name: " + employee.name)
console.log("Employee Age: " + employee.age)
console.log("Employee Role: " + employee.role)
console.log("Employee Salary: " + employee.salary)

// 6. Arithmetic Operator – Bill Calculator

let productPrice = 500
let quantity = 3
let totalPrice = productPrice * quantity
let discount = 100
let finalAmount = totalPrice - discount
console.log("Total Price: " + totalPrice)
console.log("Discount: " + discount)
console.log("Final Amount: " + finalAmount)


// 7. Comparison Operators

console.log(25 > 20) // true

console.log(15 < 10) // false

console.log(50 == "50") // true

console.log(50 === "50") // false

console.log(100 != "100") // false

console.log(100 !== "100") // true


// 8. Logical Operators
console.log(10 > 5 && 20 > 15 || 5 > 10);
             //true && true || false = true

console.log(10 < 5 || 20 >= 20 && 5 == "5");
             // false || true && true = true

console.log(15 === "15" || 10 > 5 && 8 < 3);
             //false || true && false = false

console.log(20 >= 20 && 5 !== "5" || 10 < 5);
             //true && true || false = true

console.log(25 < 20 || 30 == "30" && 10 >= 10);
             //false || true && true =true


// 9. Ternary Operator – Login
let passwordCorrect = true;
console.log(passwordCorrect ? "Login successful" : "Invalid password");



// 10. Type Casting – Marks
let mark1 = "80";
let mark2 = "70";
let totalMarks = Number(mark1) + Number(mark2);
console.log("Total Marks: " + totalMarks);


// 11. Voting Eligibility
let voter_age = 20;
if(voter_age>=18){
    console.log("You can vote")
}
else{
    console.log("You cannot vote")
}

// 12. Student Grade
let student_mark = 85;
if(student_mark>=90 && student_mark<=100){
    console.log("A Grade")
}
else if(student_mark>=75 && student_mark<=89){
    console.log("B Grade")
}
else if(student_mark>=50 && student_mark<=74){
    console.log("C Grade")
}
else{
    console.log("Fail")
}

// 13. Time Greeting
let time = 15;
if(time>=1 && time<=6){
    console.log("Early Morning")
}
else if(time>=7 && time<=12){
    console.log("Good Morning")
}
else if(time>=13 && time<=15){
    console.log("Good Afternoon")
}
else if(time>=16 && time<=19){
    console.log("Good Evening")
}
else if(time>=20 && time<=24){
    console.log("Good Night")
}
else{
    console.log("Invalid Time")
}

// 14. Nested If – Job Eligibility
let candidate_age = 22;
let height = 175;
let weight = 75;
if(candidate_age >= 21){
    if(height >= 170){
        if(weight >= 70){
            console.log("Candidate is eligible for the job.");
        }
        else{
            console.log("Candidate is not eligible: Weight is less than 70 kg.");
        }
    }
    else{
        console.log("Candidate is not eligible: Height is less than 170 cm.");
    }
}
else{
    console.log("Candidate is not eligible: Age is less than 21.");
}


// 15. Switch – Traffic Light
let trafficLight = "green";
switch(trafficLight){
    case "red":
        console.log("Stop the vehicle");
        break;
    case "yellow":
        console.log("Get ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid traffic light");
}