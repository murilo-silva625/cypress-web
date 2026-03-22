describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://secmesp.org.br/')
  })
  
  it.only('check tittle',  () => {
    cy.title().should('be.equal', 'SECMESP – Sindicato dos Empregados de Cooperativas Médicas no Estado de São Paulo')
  })

  it('click asssembleias button', () =>{
    cy.contains('a', 'Assembleias').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('click lives button', () => {
    cy.contains('a', 'Lives').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('click associe-se button', () => {
    cy.contains('a', 'Associe-se').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('click oposição button', () => {
    cy.contains('a', 'Clique aqui para cancelar oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('click contribuições button', () => {
    cy.contains('a', 'Clique aqui para cancelar oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('click conquistas button', () => {
    cy.contains('a', 'Clique aqui para cancelar oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('click feeds button', () => {
    cy.contains('a', 'Clique aqui para cancelar oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('click fale conosco+ button', () => {
    cy.contains('a', 'Clique aqui para cancelar oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })
})