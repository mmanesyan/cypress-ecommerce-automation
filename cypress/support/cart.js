export const addProductToCart = (productId) => {
  cy.visit('/products')
  cy.contains('h2', 'All Products').should('be.visible')
  cy.get(`.features_items a[data-product-id="${productId}"].add-to-cart`)
    .first()
    .click()
  cy.contains('.modal-content', 'Added!').should('be.visible')
}

export const continueShopping = () => {
  cy.contains('button', 'Continue Shopping').click()
}

export const viewCartFromModal = () => {
  cy.contains('u', 'View Cart').click()
  cy.url().should('include', '/view_cart')
}

export const cartRows = () => cy.get('#cart_info_table tbody tr')
