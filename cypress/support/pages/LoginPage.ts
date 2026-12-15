class LoginPage {
  username = '[data-test="username"]';
  password = '[data-test="password"]';
  loginButton = '[data-test="login-button"]';

  login(username: string, password: string) {
    if (username) { cy.get(this.username).type(username) };
    if (password) { cy.get(this.password).type(password) };
    cy.get(this.loginButton).click();
  }
}
export const loginPage = new LoginPage();