# Champions League API (DIO)

Uma **API RESTful** desenvolvida com **Node.js**, **Express** e **TypeScript** para gerenciar dados de jogadores e clubes, ideal para aplicativos esportivos.

---

##  Descrição

Esta aplicação oferece endpoints para:

- Criar, ler, atualizar e excluir dados de **jogadores** (CRUD).
- Listar **clubes** participantes.
- Todas as informações são armazenadas em um repositório em memória (para jogadores) e um arquivo JSON (para clubes).

---

##  Tecnologias Utilizadas

- **Node.js** com **TypeScript**
- **Express** para rotas e tratamento de requisições
- Arquitetura **em camadas**: controladores, serviços, repositórios e modelos
- **Repositorio em memória** para jogadores e **JSON** para clubes

---

##  Modelos de Dados

```ts
interface PlayerModel {
  id: number;
  name: string;
  club: string;
  nationality: string;
  position: string;
  statistics: {
    Overall: number;
    Pace: number;
    Shooting: number;
    Passing: number;
    Dribbling: number;
    Defending: number;
    Physical: number;
  };
}

interface ClubModel {
  id: number;
  name: string;
}

interface HttpResponse {
  statusCode: number;
  body: any;
}
```

---

##  Rotas da API

### Rota de Boas-Vindas

- `GET /api`  
  Retorna uma mensagem de boas-vindas, como:
  ```json
  {
    "message": "Bem vindo(a) à API da Champions League."
  }
  ```

### Jogadores

- `GET /api/players` — Busca todos os jogadores.
- `GET /api/players/:id` — Busca um jogador por ID.
- `POST /api/players` — Cria um novo jogador. Exemplo de corpo:
  ```json
  {
    "id": 0,
    "name": "string",
    "club": "string",
    "nationality": "string",
    "position": "string",
    "statistics": {
      "Overall": 0,
      "Pace": 0,
      "Shooting": 0,
      "Passing": 0,
      "Dribbling": 0,
      "Defending": 0,
      "Physical": 0
    }
  }
  ```
- `PATCH /api/players/:id` — Atualiza parcialmente (estatísticas, por ex.).
- `DELETE /api/players/:id` — Remove jogador pelo ID.

### Clubes

- `GET /api/clubs` — Retorna lista de clubes em formato simplificado:
  ```json
  [
    { "id": 1, "name": "Real Madrid" },
    { "id": 2, "name": "Barcelona" }
  ]
  ```

---

##  Como Executar

```bash
# Clone o repositório
git clone https://github.com/devgl96/champions-league-api-dio
cd champions-league-api-dio

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run start:dev
```

Projeto **open-source**, disponível publicamente no GitHub sob MIT License.
