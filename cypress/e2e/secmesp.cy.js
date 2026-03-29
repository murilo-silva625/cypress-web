describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://secmesp.org.br/')
  })
  
  it('check tittle',  () => {
    cy.title().should('be.equal', 'SECMESP – Sindicato dos Empregados de Cooperativas Médicas no Estado de São Paulo')
  })

  it('click Asssembleias button', () =>{
    cy.contains('a', 'Assembleias').click()

    cy.title().should('be.equal', 'SECMESP | Login')
  })

  it('click Lives button', () => {
    cy.contains('a', 'Lives').click()

    cy.title().should('be.equal', 'lives – SECMESP')
  })

  it('click Associe-se button', () => {
    cy.contains('a', 'Associe-se').click()

    cy.title().should('be.equal', 'associe – SECMESP')
  })

  it('click Oposição button', () => {
    cy.contains('a', 'Oposição').click()

    cy.title().should('be.equal', 'PerOposi – SECMESP')
  })

  it('click Contribuições button', () => {
    cy.contains('a', 'Contribuições').click()

    cy.title().should('be.equal', 'contribuicoes – SECMESP')
  })

  it('click Conquistas button', () => {
    cy.contains('a', 'Conquistas').click()

    cy.title().should('be.equal', 'conquistas – SECMESP')
  })

  it('click Feeds button', () => {
    cy.contains('a', 'Feeds').click()

    cy.title().should('be.equal', 'naveia – SECMESP')
  })

  it('click Fale Conosco button', () => {
    cy.contains('a', 'Fale Conosco').click()

    cy.title().should('be.equal', 'Contato – SECMESP')
  })
})