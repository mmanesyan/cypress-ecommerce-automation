export const makeUser = (prefix = 'test.user') => {
  const timestamp = Date.now()

  return {
    name: `Test User ${timestamp}`,
    email: `${prefix}.${timestamp}@example.com`,
    password: 'Password123!',
    firstName: 'Test',
    lastName: 'User',
    company: 'Automation Exercise',
    address1: '123 Test Street',
    address2: 'Suite 456',
    country: 'United States',
    state: 'California',
    city: 'Los Angeles',
    zipcode: '90001',
    mobileNumber: '5551234567',
  }
}

export const registerUser = (user = makeUser()) => {
  cy.visit('/login')
  cy.contains('h2', 'New User Signup!').should('be.visible')
  cy.get('[data-qa="signup-name"]').type(user.name)
  cy.get('[data-qa="signup-email"]').type(user.email)
  cy.get('[data-qa="signup-button"]').click()

  cy.contains('b', 'Enter Account Information').should('be.visible')
  cy.get('#id_gender1').check()
  cy.get('[data-qa="password"]').type(user.password)
  cy.get('[data-qa="days"]').select('10')
  cy.get('[data-qa="months"]').select('May')
  cy.get('[data-qa="years"]').select('1995')

  cy.get('[data-qa="first_name"]').type(user.firstName)
  cy.get('[data-qa="last_name"]').type(user.lastName)
  cy.get('[data-qa="company"]').type(user.company)
  cy.get('[data-qa="address"]').type(user.address1)
  cy.get('[data-qa="address2"]').type(user.address2)
  cy.get('[data-qa="country"]').select(user.country)
  cy.get('[data-qa="state"]').type(user.state)
  cy.get('[data-qa="city"]').type(user.city)
  cy.get('[data-qa="zipcode"]').type(user.zipcode)
  cy.get('[data-qa="mobile_number"]').type(user.mobileNumber)
  cy.get('[data-qa="create-account"]').click()

  cy.get('[data-qa="account-created"]').should('contain', 'Account Created!')
  cy.get('[data-qa="continue-button"]').click()
  cy.contains('a', `Logged in as ${user.name}`).should('be.visible')

  return cy.wrap(user)
}

export const loginUser = (user) => {
  cy.url().should('include', '/login')
  cy.contains('h2', 'Login to your account').should('be.visible')

  cy.get('[data-qa="login-email"]')
    .should('be.visible')
    .clear()
    .type(user.email)
    .should('have.value', user.email)

  cy.get('[data-qa="login-password"]')
    .clear()
    .type(user.password)
    .should('have.value', user.password)

  cy.get('[data-qa="login-button"]').click()

  cy.contains('a', `Logged in as ${user.name}`)
    .should('be.visible')
}

export const deleteLoggedInAccount = () => {
  cy.contains('a', 'Delete Account').click()
  cy.get('[data-qa="account-deleted"]').should('contain', 'Account Deleted!')
}
