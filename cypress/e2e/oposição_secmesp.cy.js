describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://secmesp.org.br/peroposi/')
  })
  
  it('check tittle',  () => {
    cy.title().should('be.equal', 'PerOposi – SECMESP')
  })

  it('creat oposição', () =>{
    cy.contains('a', 'Clique aqui para fazer oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('re-send oposição', () => {
    cy.contains('a', 'Clique aqui para reenviar seu protocolo de oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })

  it('cancel oposição', () => {
    cy.contains('a', 'Clique aqui para cancelar oposição').click()

    cy.title().should('be.equal', 'Página não encontrada – SECMESP')
  })
})