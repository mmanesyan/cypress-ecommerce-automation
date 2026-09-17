import {
  deleteLoggedInAccount,
  loginUser,
  registerUser,
} from '../support/users'

describe('Authentication Tests', () => {
  it('logs in with valid credentials', () => {
    registerUser().then((user) => {
      cy.contains('a', 'Logout').click()

      cy.url().should('include', '/login')
      cy.get('[data-qa="login-email"]').should('be.visible')
      cy.contains('a', 'Logout').should('not.exist')

      loginUser(user)
      deleteLoggedInAccount()
    })
  })

  it('shows an error for an invalid email address', () => {
    cy.visit('/login')

    cy.contains('h2', 'Login to your account').should('be.visible')
    cy.get('[data-qa="login-email"]').type('not.registered@example.com')
    cy.get('[data-qa="login-password"]').type('Password123!')
    cy.get('[data-qa="login-button"]').click()

    cy.contains('p', 'Your email or password is incorrect!').should('be.visible')
  })

  it('shows an error for an incorrect password', () => {
    registerUser().then((user) => {
      cy.contains('a', 'Logout').click()

      cy.contains('h2', 'Login to your account').should('be.visible')
      cy.get('[data-qa="login-email"]').type(user.email)
      cy.get('[data-qa="login-password"]').type('WrongPassword123!')
      cy.get('[data-qa="login-button"]').click()
      cy.contains('p', 'Your email or password is incorrect!').should('be.visible')

      loginUser(user)
      deleteLoggedInAccount()
    })
  })

  it('logs out successfully', () => {
    registerUser().then((user) => {
      cy.contains('a', 'Logout').click()

      cy.url().should('include', '/login')
      cy.contains('h2', 'Login to your account').should('be.visible')
      cy.contains('a', `Logged in as ${user.name}`).should('not.exist')

      loginUser(user)
      deleteLoggedInAccount()
    })
  })
})
