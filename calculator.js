function calculator(a, b, operator) {
  switch (operator) {
    // Arithmetic Operations
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
    case "%": return a % b;

    // Comparison Operations
    case "===": return a === b;
    case "==": return a == b;
    case ">": return a > b;
    case "<": return a < b;
    case "!=": return a != b;

    // Logical Operations
    case "&&": return a && b;
    case "||": return a || b;
    case "!": return !a;

    default:
      return "Invalid operator";
  }
}

// Test the calculator
console.log("Arithmetic Operations:");
console.log(`5 + 9 = ${calculator(5, 9, "+")}`);
console.log(`5 - 5 = ${calculator(5, 5, "-")}`);
console.log(`5 * 3 = ${calculator(5, 3, "*")}`);
console.log(`10 / 5 = ${calculator(10, 5, "/")}`);
console.log(`10 % 3 = ${calculator(10, 3, "%")}`);

console.log("\nComparison Operations:");
console.log(`20 == "20" = ${calculator(20, "20", "==")}`);
console.log(`10 === "10" = ${calculator(10, "10", "===")}`);
console.log(`10 > 5 = ${calculator(10, 5, ">")}`);
console.log(`10 < 5 = ${calculator(10, 5, "<")}`);
console.log(`10 != 5 = ${calculator(10, 5, "!=")}`);

console.log("\nLogical Operations:");
console.log(`true && false = ${calculator(true, false, "&&")}`);
console.log(`true || false = ${calculator(true, false, "||")}`);
console.log(`!true = ${calculator(true, null, "!")}`);