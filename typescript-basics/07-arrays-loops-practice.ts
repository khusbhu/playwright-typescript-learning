const productPrices: number[] = [29.99, 0, 15.99, -5, 49.99];

let validCount: number = 0;
let invalidCount: number = 0;
let validTotal: number = 0;

for (const price of productPrices) {
    if (price > 0) {
        console.log(`Price: $${price} -> Valid`);
        validCount++;
        validTotal += price;
    } else {
        console.log(`Price: $${price} -> Invalid`);
        invalidCount++;
    }
}
validTotal = Number(validTotal.toFixed(2));
const passPercentage: number = Number(((validCount / productPrices.length) * 100).toFixed(2));

console.log("----- Test Summary -----");
console.log("Total Products:", productPrices.length);
console.log("Valid Products:", validCount);
console.log("Invalid Products:", invalidCount);
console.log("Total Valid Price:", validTotal);
console.log("Pass Percentage:", passPercentage);