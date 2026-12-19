class ShoppingCart {
    private productName: string;
    private price: number;
    private quantity: number;

    constructor(productName: string, price: number, quantity: number) {
        this.productName = productName;
        this.price = price;
        this.quantity = quantity;
    }

    calculateTotal(): number {
        return Number((this.price * this.quantity).toFixed(2));
    }

    isValidQuantity(): boolean {
        return this.quantity > 0;
    }

    displayCartDetails(): void {
        console.log("----- Cart Details -----");
        console.log(`Product Name: ${this.productName}`);
        console.log(`Price: $${this.price}`);
        console.log(`Quantity: ${this.quantity}`);
        console.log(`Total: $${this.calculateTotal()}`);
    }

    updateQuantity(newQuantity: number): void {
        this.quantity = newQuantity;
    }
}

const cart1 = new ShoppingCart("Backpack", 29.99, 2);
const cart2 = new ShoppingCart("Bike Light", 9.99, 3);
const cart3 = new ShoppingCart("T-Shirt", 15.99, 0);

cart1.displayCartDetails();
cart2.displayCartDetails();

console.log("Cart 3 Valid:", cart3.isValidQuantity());

cart1.updateQuantity(4);

console.log("Updated Total:", cart1.calculateTotal());