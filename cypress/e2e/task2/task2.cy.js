describe('Task 2 - Assertions, Aliases & Custom Commands', () => {

  // REQUIRED: Use a beforeEach() block to run cy.visit() before every test
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com');
  });

  // REQUIRED: Assertion Practice targeting different elements
  it('Assertion Practice: tests using be.visible, have.text, and have.attr', () => {
    // REQUIRED: Use the Custom Command we created in commands.js
    cy.login('standard_user', 'secret_sauce');

    // 1. Assertion type 1: 'be.visible'
    cy.get('.shopping_cart_link').should('be.visible');

    // 2. Assertion type 2: 'have.text'
    cy.get('.title').should('have.text', 'Products');

    // 3. Assertion type 3: 'have.attr'
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .should('have.attr', 'name', 'add-to-cart-sauce-labs-backpack');
  });

  // REQUIRED: Alias Practice
  it('Alias Practice: Save an element and reuse it', () => {
    cy.login('standard_user', 'secret_sauce');

    // Save the first 'Add to cart' button as an alias named 'firstProductAddBtn'
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as('firstProductAddBtn');

    // Use the alias later in the same test to interact with it
    cy.get('@firstProductAddBtn').click();

    // Verify the cart updated
    cy.get('.shopping_cart_badge').should('have.text', '1');
  });

  // REQUIRED: Negative Assertion
  it('Negative Assertion: Assert an element does NOT exist', () => {
    // Purposefully trigger an error message using a locked out user
    cy.login('locked_out_user', 'secret_sauce');
    
    // First, assert the error is visible
    cy.get('[data-test="error"]').should('be.visible');

    // Click the close 'X' button on the error message
    cy.get('.error-button').click();

    // Negative Assertion: Assert the error message NO LONGER exists on the page
    cy.get('[data-test="error"]').should('not.exist');
  });

});