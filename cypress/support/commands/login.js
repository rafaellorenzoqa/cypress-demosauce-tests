import { loginPage } from "../pages/LoginPage"

Cypress.Commands.add('login', (username, password) => {
    loginPage.login(username, password);
})