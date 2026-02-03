# 🛡️ RPG Inventory API

Uma API RESTful simples, desenvolvida para gerenciar um inventário de itens de RPG. O projeto utiliza Node.js, Express e TypeScript, com um banco de dados SQLite para persistência de dados local e leve.

## ✨ Features

- **CRUD completo** para itens de inventário.
- **Criação automática** do banco de dados e tabelas na inicialização.
- **Script de Seed** para popular o banco com dados iniciais.
- **Estrutura moderna** com TypeScript e módulos ES.

## 🛠️ Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript no servidor.
- **Express**: Framework para criação da API REST.
- **TypeScript**: Superset do JavaScript que adiciona tipagem estática.
- **SQLite**: Banco de dados relacional, leve e baseado em arquivo.
- **Nodemon**: Para reiniciar o servidor automaticamente durante o desenvolvimento.
- **ts-node**: Para executar arquivos TypeScript diretamente.

## 🚀 Começando

Siga os passos abaixo para configurar e executar o projeto localmente.

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- [Git](https://git-scm.com/)

### Instalação

1.  Clone o repositório:
    ```bash
    git clone https://github.com/Samarah-Mustafa/rpg-inventory-api.git
    ```
2.  Navegue até o diretório do projeto:
    ```bash
    cd rpg-inventory-api
    ```
3.  Instale as dependências:
    ```bash
    npm install
    ```

### Executando a Aplicação

Para iniciar o servidor em modo de desenvolvimento, execute:
```bash
npm run dev
```
O servidor estará disponível em `http://localhost:3000`.

## 📜 Scripts Disponíveis

- `npm run dev`: Inicia o servidor com `nodemon`, que observa alterações nos arquivos e reinicia o servidor automaticamente.
- `npm run seed`: Limpa a tabela `itens` e a popula com uma lista de itens predefinidos. Útil para testes.

## Endpoints da API

| Método | Rota         | Descrição                               | Corpo da Requisição (Exemplo)                                                              |
| :----- | :----------- | :---------------------------------------- | :----------------------------------------------------------------------------------------- |
| `POST` | `/itens`     | Cria um novo item.                        | `{ "nome": "Poção de Mana", "tipo": "Consumível", "raridade": "Incomum", "preco": 25 }`      |
| `GET`  | `/itens`     | Lista todos os itens do inventário.       | N/A                                                                                        |
| `PUT`  | `/itens/:id` | Atualiza o nome e o preço de um item.     | `{ "nome": "Poção de Mana Maior", "preco": 50 }`                                           |
| `DELETE`| `/itens/:id` | Deleta um item específico pelo seu ID.    | N/A                                                                                        |

### Exemplo de um Item

```json
{
  "id": 1,
  "nome": "Espada de Aço",
  "tipo": "Arma",
  "raridade": "Comum",
  "peso": 3.5,
  "preco": 50.0
}
```

## 📄 Licença

Este projeto está sob a licença ISC.
