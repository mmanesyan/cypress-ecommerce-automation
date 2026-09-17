import {
  deleteLoggedInAccount,
  loginUser,
  registerUser,
} from '../support/users'

describe('Registration Tests', () => {
  it('registers a new user account', () => {
    registerUser().then(() => {
      deleteLoggedInAccount()
    })
  })

  it('shows an error when registering with an existing email', () => {
    registerUser().then((user) => {
      cy.contains('a', 'Logout').click()

      cy.contains('h2', 'New User Signup!').should('be.visible')
      cy.get('[data-qa="signup-name"]').type('Duplicate User')
      cy.get('[data-qa="signup-email"]').type(user.email)
      cy.get('[data-qa="signup-button"]').click()
      cy.contains('p', 'Email Address already exist!').should('be.visible')

      cy.visit('/login')
      cy.contains('h2', 'Login to your account').should('be.visible')

      loginUser(user)
      deleteLoggedInAccount()
    })
  })
})
