
class Product {
    productName: string;
    price: number;

    constructor(productName: string, price: number) {
        this.productName = productName;
        this.price = price;
    }

    displayProduct(): void {
        console.log(`${this.productName}: $${this.price}`);
    }

    calculateTotal(quantity: number): number {
        return Number((this.price * quantity).toFixed(2));
    }
}
 // accesss modifiers
const product1 = new Product("Backpack", 29.99);
const product2 = new Product("Bike Light", 9.99);

product1.displayProduct();
product2.displayProduct();

console.log("Total:", product1.calculateTotal(2));


class LoginPage {
    private username: string;
    private password: string;

    constructor(username: string, password: string) {
        this.username = username;
        this.password = password;
    }

    public login(): boolean {
        return this.username === "standard_user" &&
               this.password === "secret_sauce";
    }
}

const loginPage = new LoginPage(
    "standard_user",
    "secret_sauce"
);

console.log(loginPage.login());
