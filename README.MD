# Formula 1 API

API REST desenvolvida com Node.js, TypeScript e Fastify para consulta de equipes e pilotos da Fórmula 1.

O projeto foi criado com o objetivo de praticar conceitos de desenvolvimento backend utilizando uma abordagem Minimal API, explorando rotas, parâmetros de URL, tipagem com TypeScript e configuração de CORS.

## Sobre o Projeto

Esta API disponibiliza informações sobre equipes e pilotos da Fórmula 1 através de endpoints REST.

Atualmente a aplicação permite:

* Listar todas as equipes
* Listar todos os pilotos
* Consultar um piloto específico pelo ID


## Tecnologias Utilizadas

* Node.js
* TypeScript
* Fastify
* Fastify CORS
* TSX
* TSUP

## Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Acesse a pasta:

```bash
cd formula1-api
```

Instale as dependências:

```bash
npm install
```

## Executando o Projeto

```bash
npm run start:dev
```

### Watch Mode

```bash
npm run start:watch
```

### Gerar Build

```bash
npm run dist
```

### Executar Build

```bash
npm run start:dist
```

## Servidor

Por padrão a aplicação é iniciada na porta:

```text
3333
```

URL Base:

```text
http://localhost:3333
```

# Endpoints

### Listar Equipes

```http
GET /teams
```

### Exemplo

```http
GET http://localhost:3333/teams
```

### Resposta

```json
[
  {
    "id": 1,
    "name": "McLaren",
    "base": "Woking, United Kingdom"
  },
  {
    "id": 2,
    "name": "Mercedes",
    "base": "Brackley, United Kingdom"
  }
]
```

## Listar Pilotos

```http
GET /drivers
```

### Exemplo

```http
GET http://localhost:3333/drivers
```

### Resposta

```json
[
  {
    "id": 1,
    "name": "Lewis Hamilton",
    "team": "Mercedes"
  }
]
```
## Buscar Piloto por ID

```http
GET /drivers/:id
```

### Exemplo

```http
GET http://localhost:3333/drivers/1
```

### Resposta de Sucesso

```json
{
  "id": 1,
  "name": "Lewis Hamilton",
  "team": "Mercedes"
}
```

### Resposta de Erro

```json
{
  "message": "Driver not found"
}
```

Status:

```text
404 Not Found
```

## Configuração CORS

A API está configurada para aceitar requisições de qualquer origem.

```ts
origin: "*"
```

Métodos permitidos:

```text
GET
POST
```


## Conceitos Praticados

* APIs REST
* Fastify
* TypeScript
* Minimal APIs
* Route Parameters
* HTTP Status Codes
* JSON Responses
* CORS
* Async/Await


## Autora

Desenvolvido por Letícia Vitória para estudos de desenvolvimento backend com Node.js, TypeScript e Fastify.
