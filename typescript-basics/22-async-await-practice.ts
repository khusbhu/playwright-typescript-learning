function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function launchBrowser(): Promise<string>{
    return new Promise((resolve) =>{
        setTimeout(() =>{
            resolve("Browser launched");
        }, 1000);
    });
}

function navigateToWebsite(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Website loaded");
        }, 1500);
    });
}

function login(username: string, password: string): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === "standard_user" && password === "secret_sauce") {
                resolve("Login successful");
            } else {
                reject(new Error(`Invalid credentials for user: ${username}`));
            }
        }, 1000);
    });
}

function addProductToCart(productName: string): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Product added to cart: ${productName}`);
        }, 500);
    });
}

function closeBrowser(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Browser closed");
        }, 500);
    });
}

async function executeTest(username: string, password: string, productName: string): Promise<void> {
    try {
        const browserStatus = await launchBrowser();
        console.log(browserStatus);

        const navStatus = await navigateToWebsite();
        console.log(navStatus);

        const loginStatus = await login(username, password);
        console.log(loginStatus);

        const cartStatus = await addProductToCart(productName);
        console.log(cartStatus);
    } catch (error) {
        if (error instanceof Error) {
            console.error(`Test failed: ${error.message}`);
        } else {
            console.error("Test failed:", error);
        }
    } finally {
        const closeStatus = await closeBrowser();
        console.log(closeStatus);
    }
}

async function runExamples(): Promise<void> {
    console.log("--- Run 1: Valid credentials ---");
    await executeTest("standard_user", "secret_sauce", "Sauce Labs Backpack");

    console.log("\n--- Run 2: Invalid credentials ---");
    await executeTest("locked_out_user", "wrong_pass", "Sauce Labs Backpack");
}

runExamples();