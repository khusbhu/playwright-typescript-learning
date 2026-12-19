
interface LoginTestData {
    testCaseId: string;
    username: string;
    password: string;
    expectedResult: boolean;
}

const loginTestData: LoginTestData[] = [
    {
        testCaseId: "TC_001",
        username: "standard_user",
        password: "secret_sauce",
        expectedResult: true
    },
    {
        testCaseId: "TC_002",
        username: "invalid_user",
        password: "secret_sauce",
        expectedResult: false
    },
    {
        testCaseId: "TC_003",
        username: "standard_user",
        password: "wrong_password",
        expectedResult: false
    },
    {
        testCaseId: "TC_004",
        username: "",
        password: "",
        expectedResult: false
    }
];

// function validateLogin(
//     username: string,
//     password: string
// ): boolean {
//     return username === "standard_user" &&
//            password === "secret_sauce";
// }

// for (const testData of loginTestData) {

//     const actualResult = validateLogin(
//         testData.username,
//         testData.password
//     );

//     if (actualResult === testData.expectedResult) {
//         console.log(`${testData.testCaseId}: PASSED`);
//     } else {
//         console.log(`${testData.testCaseId}: FAILED`);
//     }
// }

for (const testData of loginTestData) {

    const {
        testCaseId,
        username,
        password,
        expectedResult
    } = testData;

    const actualResult = validateLogin(username, password);

    console.log(
        `${testCaseId}: ${actualResult === expectedResult ? "PASS" : "FAIL"}`
    );
}
