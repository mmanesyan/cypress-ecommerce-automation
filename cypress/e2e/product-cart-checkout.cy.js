import {
  addProductToCart,
  cartRows,
  continueShopping,
  viewCartFromModal,
} from '../support/cart'
import { deleteLoggedInAccount, registerUser } from '../support/users'

const shouldHaveExactText = (selector, expectedText) => {
  cy.get(selector).should(($element) => {
    expect($element.text().trim()).to.eq(expectedText)
  })
}

const shouldHaveCartProduct = (productId, product) => {
  cy.get(`#product-${productId}`).within(() => {
    shouldHaveExactText('.cart_description h4 a', product.name)
    shouldHaveExactText('.cart_price p', product.price)
    shouldHaveExactText('.cart_quantity button', product.quantity)
    shouldHaveExactText('.cart_total p', product.total)
  })
}

describe('Product, Cart, and Checkout Tests', () => {
  it('opens a product and verifies its details', () => {
    cy.visit('/products')

    cy.contains('h2', 'All Products').should('be.visible')
    cy.get('a[href="/product_details/1"]').first().click()

    cy.url().should('include', '/product_details/1')
    cy.get('.product-information').within(() => {
      cy.contains('h2', 'Blue Top').should('be.visible')
      cy.contains('p', 'Category: Women > Tops').should('be.visible')
      cy.contains('span', 'Rs. 500').should('be.visible')
      cy.contains('p', 'Availability:').should('be.visible')
      cy.contains('p', 'Condition:').should('be.visible')
      cy.contains('p', 'Brand:').should('be.visible')
    })
  })

  it('adds a product to the cart', () => {
    addProductToCart(1)
    viewCartFromModal()

    cartRows().should('have.length', 1)
    shouldHaveCartProduct(1, {
      name: 'Blue Top',
      price: 'Rs. 500',
      quantity: '1',
      total: 'Rs. 500',
    })
  })

  it('removes a product from the cart', () => {
    addProductToCart(1)
    viewCartFromModal()

    cy.get('.cart_quantity_delete').click()
    cy.contains('b', 'Cart is empty!').should('be.visible')
  })

  it('adds two different products to the cart', () => {
    addProductToCart(1)
    continueShopping()
    addProductToCart(2)
    viewCartFromModal()

    cartRows().should('have.length', 2)
    shouldHaveCartProduct(1, {
      name: 'Blue Top',
      price: 'Rs. 500',
      quantity: '1',
      total: 'Rs. 500',
    })
    shouldHaveCartProduct(2, {
      name: 'Men Tshirt',
      price: 'Rs. 400',
      quantity: '1',
      total: 'Rs. 400',
    })
  })

  it('verifies product quantity and price in the cart', () => {
    cy.visit('/product_details/1')

    cy.get('#quantity').clear().type('4')
    cy.get('button.cart').click()
    viewCartFromModal()

    shouldHaveCartProduct(1, {
      name: 'Blue Top',
      price: 'Rs. 500',
      quantity: '4',
      total: 'Rs. 2000',
    })
  })

  it('verifies checkout information before payment', () => {
    registerUser().then((user) => {
      addProductToCart(1)
      viewCartFromModal()

      cy.contains('a', 'Proceed To Checkout').click()
      cy.contains('h2', 'Address Details').should('be.visible')
      cy.contains('#address_delivery', user.firstName).should('be.visible')
      cy.contains('#address_delivery', user.lastName).should('be.visible')
      cy.contains('#address_delivery', user.address1).should('be.visible')
      cy.contains('#address_delivery', user.city).should('be.visible')
      cy.contains('h2', 'Review Your Order').should('be.visible')
      shouldHaveCartProduct(1, {
        name: 'Blue Top',
        price: 'Rs. 500',
        quantity: '1',
        total: 'Rs. 500',
      })

      deleteLoggedInAccount()
    })
  })

  it('completes checkout using the demo payment flow', () => {
    registerUser().then((user) => {
      addProductToCart(1)
      viewCartFromModal()

      cy.contains('a', 'Proceed To Checkout').click()
      cy.contains('h2', 'Address Details').should('be.visible')
      cy.contains('h2', 'Review Your Order').should('be.visible')
      cy.get('textarea[name="message"]').type('Please deliver during business hours.')
      cy.contains('a', 'Place Order').click()

      cy.get('[data-qa="name-on-card"]').type(`${user.firstName} ${user.lastName}`)
      cy.get('[data-qa="card-number"]').type('4111111111111111')
      cy.get('[data-qa="cvc"]').type('123')
      cy.get('[data-qa="expiry-month"]').type('12')
      cy.get('[data-qa="expiry-year"]').type('2030')
      cy.get('[data-qa="pay-button"]').click()

      cy.get('[data-qa="order-placed"]').should('contain', 'Order Placed!')
      cy.get('[data-qa="continue-button"]').click()
      deleteLoggedInAccount()
    })
  })
})
