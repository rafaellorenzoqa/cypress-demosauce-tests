import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginPage } from "../support/pages/LoginPage";

Given("I am on the login page", () => {
    cy.visit("/");
})

When("I log in with the username {string} and the password {string}", (username: string, password: string) => {
    cy.login(username,password);
})

Then("I should see the error message {string}", (message: string) => {
    cy.get('[data-test="error"]').should('be.visible')
      .and('have.text',message);
})

Then("I should be taken to the Products page", () => {
    cy.location("pathname").should('eq', "/inventory.html");
    cy.get('[data-test="title"]').should('have.text', "Products");
})

Given("I am on the Products page", () => {
    cy.visit("/");
    loginPage.login("standard_user", "secret_sauce");
    //cy.login("standard_user", "secret_sauce")
})

When("I log out", () => {
    cy.get('#react-burger-menu-btn').click();
    cy.get('[data-test="logout-sidebar-link"]').click();
})

Then("I should be taken back to the login screen", () => {
    cy.location("pathname").should('eq', "/");
    cy.get('.login_logo').should('have.text', "Swag Labs");
})

When("I try to access the path {string} without validation", (path: string) => {
    cy.visit(`${path}`, {failOnStatusCode: false});
})