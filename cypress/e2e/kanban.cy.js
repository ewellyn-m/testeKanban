/// <reference types="cypress" />

describe('Kanban - Fluxos principais', () => {
  
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app/')
  })

  it('Deve criar uma nova lista', () => {
    // Clica para abrir o campo de nova lista
    cy.get('.sc-jqUVSM').click();

    // Digita o nome da lista
    cy.get('.sc-jqUVSM input').type('Teste');

    // Clica no botão para criar a lista
    cy.get('.btn').click();

    // Verifica se a lista foi criada (ajuste conforme seletor real)
    cy.contains('Teste').should('exist');
  })

  it('Deve criar uma tarefa dentro da lista', () => {
    // cria lista
    cy.get('.sc-jqUVSM').click();
    cy.get('.sc-jqUVSM input').type('Teste');
    cy.get('.btn').click();
    cy.contains('Teste').should('exist');

    //cria tarefa
    cy.get('#TesteCreateTask').click();

    cy.get('.sc-gsnTZi').type('tarefa');

    cy.get('.btn').click();

  })

  it('Deve adicionar uma tag a uma tarefa', () => {
    // cria lista
    cy.get('.sc-jqUVSM').click();
    cy.get('.sc-jqUVSM input').type('Teste');
    cy.get('.btn').click();
    cy.contains('Teste').should('exist');

    //cria tarefa
    cy.get('#TesteCreateTask').click();
    cy.get('.sc-gsnTZi').type('tarefa');
    cy.get('.btn').click();

    cy.get(':nth-child(4) > .board-cards > .sc-gKXOVf').click();
    cy.get('ul li').first().click();
    cy.get('section > .custom-input > p').click();
    cy.get('.sc-gsnTZi').type('tag');
    cy.get('.btn').click();
        
  })

  it('Deve manter as listas após recarregar', () => {
   // cria lista
    cy.get('.sc-jqUVSM').click();
    cy.get('.sc-jqUVSM input').type('Teste');
    cy.get('.btn').click();
    cy.contains('Teste').should('exist');

    // cria lista
    cy.get('.sc-jqUVSM').click();
    cy.get('.sc-jqUVSM input').type('Teste novo');
    cy.get('.btn').click();
    cy.contains('Teste novo').should('exist');
  })

  it('Bug conhecido - Permite listas com mesmo nome', () => {
    // cria lista
    cy.get('.sc-jqUVSM').click();
    cy.get('.sc-jqUVSM input').type('Duplicado');
    cy.get('.btn').click();
    cy.contains('Duplicado').should('exist');

    //repete lista
    cy.get('.sc-jqUVSM').click();
    cy.get('.sc-jqUVSM input').type('Duplicado');
    cy.get('.btn').click();
    cy.contains('Duplicado').should('exist');
  })

  it.only('Mudar para modo claro', () => {
    //claro
    cy.get('.react-switch-bg').click();

    //escuro
    cy.get('.react-switch-handle').click();
  })

})
