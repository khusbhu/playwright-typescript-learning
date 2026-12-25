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

// loops 

const users: string[] = [
    "standard_user",
    "locked_out_user",
    "problem_user",
    "performance_glitch_user"
];

// for (let i = 0; i < users.length; i++) {
//     console.log("Testing user:", users[i]);
// }

// for of loop
// for (const user of users) {
//     console.log("Testing user:", user);
// }

// for each loop
users.forEach((user) => {
    console.log("Testing user:", user);
});
