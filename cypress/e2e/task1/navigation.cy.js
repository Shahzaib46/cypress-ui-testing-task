describe('Task 1 - Navigation Tests', () => {

  it('Navigation Test 1: Click on cart link and assert page heading', () => {
    // Login to access the store
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // Click on the cart link
    cy.get('.shopping_cart_link').click();
    
    // Assert the correct page opens
    cy.get('.title').should('have.text', 'Your Cart'); 
  });

  it('Navigation Test 2: Visit Cart, then Checkout, and assert both', () => {
    // Login
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // Visit Page 1 (Cart) and assert
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');

    // Visit Page 2 (Checkout) in sequence and assert
    cy.get('#checkout').click();
    cy.url().should('include', '/checkout-step-one.html');
    cy.get('.title').should('have.text', 'Checkout: Your Information');
  });

});