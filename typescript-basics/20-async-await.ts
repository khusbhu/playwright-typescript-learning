function loadPage(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Page loaded successfully");
        }, 2000);
    });
}

async function executeTest(): Promise<void> {
    console.log("Test Started");

    const result = await loadPage();

    console.log(result);
    console.log("Test Completed");
}

executeTest();
