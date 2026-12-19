interface ProductTestData {
    testCaseId: string;
    productName: string;
    price: number;
    quantity: number;
    expectedTotal: number;
}

const cartTestData: ProductTestData[] = [
    {
        testCaseId: "TC_001",
        productName: "Backpack",
        price: 29.99,
        quantity: 2,
        expectedTotal: 59.98,
    },
    {
        testCaseId: "TC_002",
        productName: "Bike Light",
        price: 9.99,
        quantity: 3,
        expectedTotal: 29.97,
    },
    {
        testCaseId: "TC_003",
        productName: "T-Shirt",
        price: 15.99,
        quantity: 2,
        expectedTotal: 31.98,
    },
    {
        testCaseId: "TC_004",
        productName: "Jacket",
        price: 49.99,
        quantity: 1,
        expectedTotal: 40.00,
    },
    {
        testCaseId: "TC_005",
        productName: "Onesie",
        price: 7.99,
        quantity: 0,
        expectedTotal: 0.00,
    },
];

function calculateCartTotal(price: number, quantity: number): number {
    return Number((price * quantity).toFixed(2));
}

function calculatePassPercentage(passed: number, total: number): number {
    if (total === 0) {
        return 0;
    }
    return Number(((passed / total) * 100).toFixed(2));
}

let passedCount: number = 0;
let failedCount: number = 0;

// for (const item of cartTestData) {
//     const actualTotal = calculateCartTotal(item.price, item.quantity);

//     if (actualTotal === item.expectedTotal) {
//         console.log(`${item.testCaseId} (${item.productName}): PASS`);
//         passedCount++;
//     } else {
//         console.log(`${item.testCaseId} (${item.productName}): FAIL` +`(Expected: ${item.expectedTotal}, Actual: ${actualTotal}` );
//         failedCount++;
//     }
// }

for (const item of cartTestData) {
    const {
        testCaseId,
        productName,
        price,
        quantity,
        expectedTotal
    } = item;

    const actualTotal = calculateCartTotal(price, quantity);

    if (actualTotal === expectedTotal) {
        console.log(`${testCaseId} (${productName}): PASS`);
        passedCount++;
    } else {
        console.log(
            `${testCaseId} (${productName}): FAIL ` +
            `(Expected: ${expectedTotal}, Actual: ${actualTotal})`
        );
        failedCount++;
    }
}
const totalTests = cartTestData.length;
const passPercentage = calculatePassPercentage(passedCount, totalTests);

console.log("----- Test Execution Summary -----");
console.log(`Total Test Cases: ${totalTests}`);
console.log(`Passed: ${passedCount}`);
console.log(`Failed: ${failedCount}`);
console.log(`Pass Percentage: ${passPercentage}%`);