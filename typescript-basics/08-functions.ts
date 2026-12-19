function launchBrowser(): void {
    console.log("Launching browser");
}

launchBrowser();
launchBrowser();


function login(username: string, password: string): void {
    console.log(`Entering username: ${username}`);
    console.log("Entering password");
    console.log("Clicking login button");
}

login("standard_user", "secret_sauce");
login("locked_out_user", "secret_sauce");

function login(username: string): void {
    console.log(username);
}

login("standard_user");


function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}

const cartTotal = calculateTotal(29.99, 2);

console.log("Cart Total:", cartTotal);

function isValidPrice(price: number): boolean {
    return price > 0;
}

console.log(isValidPrice(29.99));
console.log(isValidPrice(0));
console.log(isValidPrice(-5));

const productPrices: number[] = [29.99, 0, 15.99, -5, 49.99];

for (const price of productPrices) {
    if (isValidPrice(price)) {
        console.log(`PASS: ${price}`);
    } else {
        console.log(`FAIL: ${price}`);
    }
}