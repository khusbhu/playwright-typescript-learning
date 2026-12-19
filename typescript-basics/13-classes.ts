class Product {
    productName: string = "Backpack";
    price: number = 29.99;

    displayProduct(): void {
        console.log("Product:", this.productName);
        console.log("Price:", this.price);
    }
}

const product = new Product();

product.displayProduct();
