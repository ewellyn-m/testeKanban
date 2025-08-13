# Projeto Kanban - Testes Automatizados com Cypress

Este repositório contém testes automatizados end-to-end para o **Kanban** usando **Cypress**.

O objetivo é validar os principais fluxos do aplicativo:

- Criar listas
- Criar tarefas
- Adicionar tags às tarefas
- Verificar persistência das listas após recarregar
- Testar bug conhecido de listas com mesmo nome
- Alternar entre modo claro e escuro

---

## Pré-requisitos

Antes de rodar os testes, você precisa ter:

- [Node.js](https://nodejs.org/) (recomendado versão 18+)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Cypress instalado (já incluído no `package.json`)

---

Testes incluídos

Criar uma nova lista

Criar uma tarefa dentro da lista

Adicionar uma tag a uma tarefa

Manter listas após recarregar a página

Bug conhecido: Permite criar listas com o mesmo nome

Alternar entre modo claro e escuro

Observações

Alguns testes usam seletores específicos do projeto (.sc-jqUVSM, #TesteCreateTask, etc.) e podem precisar de ajustes caso o layout mude.

O bug de listas duplicadas é conhecido e está sendo reportado para o time de desenvolvimento.

## Instalação

1. Clone o repositório:

```bash
git clone https://github.com/ewellyn-m/testeKanban.git

cd testeKanban

npm install
# ou
yarn install

-Estrutura do projeto

cypress/e2e → Contém os arquivos de teste (kanban.cy.js)
npx cypress open
Isso abre o Cypress Test Runner, onde você pode selecionar os testes que deseja rodar visualmente.
