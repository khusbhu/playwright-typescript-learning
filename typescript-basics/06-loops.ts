
const statusCodes: number[] = [200, 404, 200, 500, 200];

let passedCount: number = 0;
let failedCount: number = 0;

for (const statusCode of statusCodes) {
    if (statusCode === 200) {
        console.log(`PASS: Status code ${statusCode}`);
        passedCount++;
    } else {
        console.log(`FAIL: Status code ${statusCode}`);
        failedCount++;
    }
}

console.log("----- Test Summary -----");
console.log("Total Tests:", statusCodes.length);
console.log("Passed:", passedCount);
console.log("Failed:", failedCount);