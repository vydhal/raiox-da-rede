# Guia de Configuração e Execução (Nova Máquina)

Siga estes passos para rodar o projeto em um novo ambiente com suporte a Docker.

## Pré-requisitos
- Node.js (v18 ou superior)
- Docker e Docker Compose instalados
- Git

## Passo a Passo

1. **Clonar o Repositório**
   ```bash
   git clone <URL_DO_SEU_REPOSITORIO>
   cd raiox-da-rede
   ```

2. **Instalar Dependências**
   ```bash
   npm install
   ```

3. **Configurar Variáveis de Ambiente**
   - Crie um arquivo `.env` na raiz do projeto (copie o `.env.example` se existir, ou crie um novo).
   - Adicione a seguinte linha (ajustada para o Docker Compose criado):
     ```
     DATABASE_URL="postgresql://admin:password@localhost:5432/raiox_da_rede?schema=public"
     ```

4. **Subir o Banco de Dados**
   Execute o docker-compose para iniciar o PostgreSQL:
   ```bash
   docker-compose up -d
   ```
   *Aguarde alguns instantes para o banco inicializar completamente.*

5. **Executar Migrações do Banco**
   Isso criará as tabelas no banco de dados baseadas no esquema Prisma.
   ```bash
   npx prisma migrate dev --name init
   ```

6. **Importar Dados do Censo (Seed)**
   Isso lerá o arquivo `censo.csv` e populará o banco.
   ```bash
   npm run seed
   ```

7. **Iniciar o Servidor Backend**
   Em um terminal:
   ```bash
   npm run server
   ```
   O servidor rodará em `http://localhost:3000`.

8. **Iniciar o Frontend**
   Em outro terminal:
   ```bash
   npm run dev
   ```
   O frontend rodará (geralmente) em `http://localhost:5173`.

## Estrutura do Projeto
- `prisma/schema.prisma`: Definição do banco de dados.
- `prisma/seed.ts`: Script de importação dos dados.
- `server.ts`: Servidor backend (API).
- `src/`: Código fonte do frontend (React).
