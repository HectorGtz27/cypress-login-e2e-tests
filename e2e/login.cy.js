describe('Suite de Pruebas E2E - Inicio de Sesión', () => {
  
  beforeEach(() => {
    cy.visit('./login.html');
  });

  it('Inicia sesión exitosamente con credenciales válidas', () => {
    cy.fixture('users').then((userData) => {
      // Llenar formulario con credenciales válidas
      cy.get('#email').type(userData.validUser.email);
      cy.get('#password').type(userData.validUser.password);
      cy.get('#login-btn').click();
      
      // Aserciones: Verificar navegación exitosa
      cy.url().should('include', '/dashboard');
      cy.get('#dashboard').should('be.visible');
      cy.get('h1').should('contain', 'Bienvenido');
      cy.get('#error-message').should('not.be.visible');
    });
  });

  it('Muestra error con credenciales inválidas', () => {
    cy.fixture('users').then((userData) => {
      // Llenar formulario con credenciales inválidas
      cy.get('#email').type(userData.invalidUser.email);
      cy.get('#password').type(userData.invalidUser.password);
      cy.get('#login-btn').click();
      
      // Aserciones: Verificar mensaje de error
      cy.get('#error-message')
        .should('be.visible')
        .and('contain', 'Credenciales inválidas');
      
      // Verificar que no navega al dashboard
      cy.url().should('not.include', '/dashboard');
      cy.get('#dashboard').should('not.be.visible');
    });
  });

  it('Muestra error cuando los campos están vacíos', () => {
    // Hacer clic en login sin llenar campos
    cy.get('#login-btn').click();
    
    // Aserciones: Verificar mensaje de error
    cy.get('#error-message')
      .should('be.visible')
      .and('contain', 'Por favor llena todos los campos');
    
    // Verificar que no navega
    cy.url().should('not.include', '/dashboard');
  });
});
  