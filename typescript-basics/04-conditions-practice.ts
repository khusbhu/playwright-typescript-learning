const statusCode: number = 200;
const isProductAvailable: boolean = true;
const quantity: number = 2;
const productPrice: number = 29.99; 
const totalPrice: number = productPrice * quantity;
const expectedTotal: number = 59.98;
const actualTotal: number = Number(totalPrice.toFixed(2));

// TC_001: Verify API response
if (statusCode === 200) {
    console.log("TC_001: API Test Passed");
} else {
    console.log(`TC_001: API Test Failed (statusCode=${statusCode})`);
}

// TC_002: Verify product availability
if (isProductAvailable && quantity > 0) {
    console.log("TC_002: Product can be purchased");
} else {
    console.log("TC_002: Product cannot be purchased");
}

// TC_003: Verify cart total
if (actualTotal === expectedTotal) {
    console.log("TC_003: Cart Total Matched");
} else {
    console.log(`TC_003: Cart Total Mismatch (Expected=${expectedTotal}, Actual=${actualTotal})`);
}