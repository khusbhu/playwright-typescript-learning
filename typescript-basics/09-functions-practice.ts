// 1. Validate login credentials
function validateLogin(username: string, password: string): boolean {
    return username === "standard_user" && password === "secret_sauce";
}

// 2. Compare actual and expected HTTP status codes
function validateStatusCode(actualStatus: number, expectedStatus: number): boolean {
    return actualStatus === expectedStatus;
}

// 3. Calculate cart total (rounded to 2 decimal places)
function calculateCartTotal(price: number, quantity: number): number {
    return Number((price * quantity).toFixed(2));
}

// 4. Calculate pass percentage (safely handles total = 0)
function calculatePassPercentage(passed: number, total: number): number {
    if (total === 0) {
        return 0;
    }
    return Number(((passed / total) * 100).toFixed(2));
}

// --- Example Usage ---
console.log("Login Valid:", validateLogin("standard_user", "secret_sauce"));
console.log("Login Invalid:", validateLogin("locked_out_user", "wrong"));
console.log("Status Code Match:", validateStatusCode(200, 200));
console.log("Cart Total:", calculateCartTotal(29.99, 2));
console.log("Pass Percentage:", calculatePassPercentage(3, 5));
console.log(validateStatusCode(404, 200));
console.log(calculatePassPercentage(0, 0));
console.log(calculatePassPercentage(10, 10));
console.log(calculatePassPercentage(0, 10));    1