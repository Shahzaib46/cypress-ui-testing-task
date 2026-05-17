describe('Task 1 - Login Tests', () => {

  it('Login Test 1: Enter valid username and password and land on dashboard', () => {
    cy.visit('https://www.saucedemo.com'); 
    cy.get('#user-name').type('standard_user'); 
    cy.get('#password').type('secret_sauce'); 
    cy.get('#login-button').click(); 
    cy.url().should('include', '/inventory.html'); 
  });

  it('Login Test 2: Enter an incorrect password and see error message', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('wrong_password'); 
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('be.visible'); 
  });

  it('Login Test 3: Leave fields empty and assert validation message', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#login-button').click(); 
    cy.get('[data-test="error"]').should('contain.text', 'Username is required'); 
  });

});