# API de Biblioteca (Express + MongoDB)

Projeto de exemplo tipo aluno, com codigos simples, umas gambiarrinhas e comentarios com uns errinhos de portugues.

## Tecnologias
- Express
- Mongoose
- Dotenv
- Nodemon (dev)

## Como rodar
1. Copie o arquivo `.env.example` para `.env` e ajuste o `MONGODB_URI` e `PORT`.
2. Instale as dependencias.
3. Rode o servidor em dev.

### Comandos rapidos
- `npm run dev` — inicia a API em modo desenvolvimento (com nodemon)
- `npm start` — inicia a API em modo normal
- `npm run collections` — zera as colecoes do banco e recria elas vazias

## Endpoints
- POST `/users` — cria usuario
- GET `/users` — lista usuarios
- POST `/authors` — cria autor
- GET `/authors` — lista autores
- POST `/books` — cria livro
- GET `/books` — lista livros
- POST `/loans` — realiza emprestimo (usa `userId` e `bookId`)

Veja tambem `routes.http` para exemplos de requisicao no VS Code.
