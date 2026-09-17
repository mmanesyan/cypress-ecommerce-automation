const productNames = () =>
  cy.get('.features_items .productinfo p').then(($products) =>
    $products.toArray().map((product) => product.innerText.trim().toLowerCase())
  )

describe('Product Search Tests', () => {
  it('searches for an existing product', () => {
    const searchTerm = 'blue top'

    cy.visit('/products')

    cy.contains('h2', 'All Products').should('be.visible')
    cy.get('#search_product').type(searchTerm)
    cy.get('#submit_search').click()

    cy.contains('h2', 'Searched Products').should('be.visible')
    cy.get('.features_items .productinfo').should('have.length.greaterThan', 0)
    productNames().should((names) => {
      expect(names).to.not.be.empty
      expect(names.every((name) => name.includes(searchTerm))).to.be.true
    })
  })

  it('shows no products for a nonexistent search term', () => {
    cy.visit('/products')

    cy.contains('h2', 'All Products').should('be.visible')
    cy.get('#search_product').type('product-that-does-not-exist-12345')
    cy.get('#submit_search').click()

    cy.contains('h2', 'Searched Products').should('be.visible')
    cy.get('.features_items .productinfo').should('have.length', 0)
  })
})
