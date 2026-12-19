
class BasePage {
    openPage(url: string): void {
        console.log(`Opening page: ${url}`);
    }

    getTitle(): void {
        console.log("Getting page title");
    }
}

class LoginPage extends BasePage {
    login(username: string, password: string): void {
        console.log(`Entering username: ${username}`);
        console.log("Entering password");
        console.log("Clicking login button");
    }
}

const loginPage = new LoginPage();

loginPage.openPage("https://www.saucedemo.com");
loginPage.getTitle();
loginPage.login("standard_user", "secret_sauce");
