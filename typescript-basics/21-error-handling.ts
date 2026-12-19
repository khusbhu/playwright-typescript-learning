
function login(username: string, password: string): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (
                username === "standard_user" &&
                password === "secret_sauce"
            ) {
                resolve("Login Successful");
            } else {
                reject(new Error("Invalid Credentials"));
            }
        }, 1000);
    });
}

async function executeLoginTest(): Promise<void> {
    try {
        const result = await login(
            "standard_user",
            "secret_sauce"
        );

        console.log(result);

    } catch (error) {
        if (error instanceof Error) {
            console.log("Error:", error.message);
        } else {
            console.log("Unexpected error:", error);
        }

    } finally {
        console.log("Test Execution Completed");
    }
}

executeLoginTest();