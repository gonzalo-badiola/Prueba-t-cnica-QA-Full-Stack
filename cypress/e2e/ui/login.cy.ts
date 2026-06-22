describe('Smoke Test - Login SauceDemo', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  // 1. Login exitoso con credenciales válidas
  it('Login exitoso', () => {
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.url().should('include', '/inventory.html')
  })

  // 2. Login fallido con contraseña incorrecta
  it('Login fallido - contraseña incorrecta', () => {
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('wrong_password')
    cy.get('#login-button').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match')
  })

  // 3. Validación de campos obligatorios
  it('Validación de campos obligatorios', () => {
    cy.get('#login-button').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username is required')
  })

})