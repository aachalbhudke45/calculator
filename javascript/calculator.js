function calculator(a, b, op) {
    if (op === "+") {
        return a + b;
    } 
    else if (op === "-") {
        return a - b;
    } 
    else if (op === "*") {
        return a * b;
    } 
    else if (op === "/") {
        if (b === 0) {
            return "Cannot divide by zero";
        }
        return a / b;
    } 
    else {
        return "Invalid operator";
    }
}

let result = calculator(2, 7, "*");
console.log("Result = " + result);