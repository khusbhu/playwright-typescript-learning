function loadPage(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Page loaded successfully");
        }, 2000);
    });
}

loadPage().then((message) => {
    console.log(message);
});