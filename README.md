# API de Transações Financeiras

API REST em Node.js projetada para registrar transações financeiras, controlar receitas e despesas e categorizá-las com tags personalizadas.

## Funcionalidades

- **Controle de Transações**: registra movimentações financeiras com valor, data, tipo (entrada/saída) e descrição.
- **Categorização por Tags**: agrupa transações usando tags flexíveis (ex.: "Alimentação", "Salário", "Aluguel") para facilitar o acompanhamento financeiro.
- **Configuração Automatizada do Banco**: inclui scripts de seed para inicializar a aplicação com tags pré-cadastradas.

## Tecnologias

- **Runtime**: Node.js
- **Framework**: Express.js
- **Banco de Dados**: PostgreSQL / MySQL (via Sequelize ORM)
- **ORM**: Sequelize

## Estrutura do Projeto

```text
Transactions_api/
├── src/
│   ├── config/       # Configuração de conexão com o banco
│   ├── controllers/  # Regras de negócio e operações no banco
│   ├── models/       # Definição dos modelos no Sequelize (Transactions, Tags)
│   ├── router/       # Mapeamento das rotas HTTP
│   └── seeds/        # Scripts de carga inicial (ex.: seedTags.js)
├── app.js            # Arquivo principal do servidor
├── .env.example      # Modelo de variáveis de ambiente
└── package.json      # Dependências e scripts de execução
```
