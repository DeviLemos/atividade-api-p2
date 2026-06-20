# Atividade API

API REST backend desenvolvida para demonstrar uma arquitetura híbrida com dois bancos de dados, autenticação JWT e boas práticas de segurança OWASP.

## Objetivo

Este projeto expõe endpoints para gerenciamento de usuários, carros, motos e marcas de roupa, servindo como referência de uma API Express completa pronta para execução via Docker, sem dependências locais além do Docker.

## Tecnologias

- Node.js 20 LTS
- Express
- MongoDB com Mongoose
- MySQL 8 com Sequelize e mysql2
- JWT (jsonwebtoken)
- bcryptjs para hash de senhas
- Joi para validação
- Helmet, CORS, express-rate-limit, express-mongo-sanitize e hpp para segurança
- Jest e Supertest para testes de integração
- Swagger (swagger-jsdoc e swagger-ui-express)
- dotenv para variáveis de ambiente
- Docker e Docker Compose

## Por que dois bancos?

A API utiliza uma abordagem poliglota de persistência para demonstrar cenários reais onde diferentes tipos de dados se beneficiam de modelos distintos.

- **MySQL (relacional)** armazena usuários, que exigem integridade referencial, campos estruturados e unicidade de e-mail.
- **MongoDB (NoSQL)** armazena carros, motos e marcas de roupa, recursos com esquemas flexíveis e operações CRUD document-oriented.

## Autenticação JWT

Rotas protegidas exigem um token Bearer obtido via `POST /api/auth/login`. O token possui expiração configurável pela variável `JWT_EXPIRES_IN`.

## Proteção de rotas

- Middleware `authenticate` valida o JWT em rotas protegidas.
- Middleware `authorizeRoles` restringe acesso por papel (`user` ou `admin`).
- CRUDs de carros, motos e marcas exigem autenticação.
- CRUD de usuários é exclusivo para administradores.

## Práticas OWASP aplicadas

- Helmet para headers de segurança
- CORS configurável
- Rate limiting em rotas de autenticação
- Sanitização contra NoSQL injection
- Proteção contra HTTP Parameter Pollution (hpp)
- Validação de entrada com Joi
- Senhas com hash bcryptjs
- JWT secret em variável de ambiente
- Tratamento global de erros sem expor stack trace em produção

## Testes

Testes de integração com Jest e Supertest cobrem todos os endpoints, incluindo cenários de 401, 403 e 400.

## Execução via Docker

O fluxo principal de entrega é via Docker. Não é necessário instalar Node.js localmente.

### Subir a API

```bash
docker compose up --build
```

### Rodar testes

```bash
docker compose --profile test run --rm test
```

### Acessos

- API: http://localhost:3000
- Health check: http://localhost:3000/health
- Swagger: http://localhost:3000/api-docs

## Configuração

Copie `.env.example` para `.env` e ajuste as variáveis conforme necessário:

```bash
cp .env.example .env
```
