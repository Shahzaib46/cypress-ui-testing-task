describe('Task 1 - Form Tests', () => {

  it('Form Test 1: Fill out the checkout form and submit', () => {
    // Login and navigate directly to the checkout form
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.get('.shopping_cart_link').click();
    cy.get('#checkout').click();

    // Fill out the checkout form
    cy.get('#first-name').type('John');
    cy.get('#last-name').type('Doe');
    cy.get('#postal-code').type('54000');
    
    // Submit the form
    cy.get('#continue').click();
    
    // Assert the result (moving to the overview page)
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.title').should('have.text', 'Checkout: Overview');
  });

});