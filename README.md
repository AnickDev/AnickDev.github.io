# Vitrine Academy

O **Vitrine Academy** é uma plataforma web desenvolvida para auxiliar estudantes na organização, no registro e no acompanhamento de sua trajetória acadêmica. O sistema permite documentar atividades, projetos, aprendizados e reflexões ao longo do ano letivo.

## Funcionalidades

- Cadastro e autenticação de usuários.
- Login com autenticação JWT.
- Gerenciamento de perfil e foto do usuário.
- Cadastro, consulta, edição e exclusão de áreas do conhecimento.
- Registro e gerenciamento de projetos e trabalhos.
- Registro de diários bimestrais.
- Registro de reflexões anuais.
- Upload e gerenciamento de mídias e arquivos.
- Isolamento dos dados de cada usuário.
- Integração entre frontend e backend.

## Tecnologias utilizadas

### Frontend
- React
- JavaScript (JSX)
- CSS
- Vite
- React Router DOM
- Lucide React

### Backend
- Node.js
- Express
- JavaScript
- Sequelize
- MySQL
- MySQL2
- JWT (JSON Web Token)
- Bcrypt
- Multer
- Dotenv

## Requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js
- MySQL Server
- MySQL Workbench (opcional, para visualizar e administrar o banco de dados)

## Estrutura do projeto

```text
AnickDev.github.io/
│
├── backend/
│   ├── public/
│   │   └── uploads/
│   ├── scripts/
│   │   └── setupDatabase.js
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── Vitrine-academy-frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── .gitignore
├── banco.sql
└── README.md
```

## Configuração e execução

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta principal:

```bash
cd AnickDev.github.io
```

### 2. Configurar o backend

Entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo chamado `.env`, utilizando o `.env.example` como referência.

Configure as variáveis de ambiente com os dados do MySQL instalado na sua máquina:

```env
JWT_SECRET=coloque_um_segredo_aqui

DB_NAME=portfolioSenai
DB_USER=seu_usuario_mysql
DB_PASSWORD=sua_senha_mysql
DB_HOST=localhost
```

**Importante:** substitua os valores de exemplo pelos dados corretos da sua instalação do MySQL. O arquivo `.env` não deve ser compartilhado nem enviado ao GitHub.

### 3. Criar e importar o banco de dados

Ainda dentro da pasta `backend`, execute:

```bash
npm run setup
```

Esse comando realiza automaticamente:

- Criação do banco de dados configurado no `.env`.
- Importação da estrutura das tabelas.
- Importação dos dados de demonstração presentes no arquivo `banco.sql`.

O arquivo `banco.sql` está localizado na raiz do projeto.

**Atenção:** execute esse comando somente na instalação inicial, com o banco vazio. Caso já existam tabelas, a importação será cancelada para proteger os dados existentes.

### 4. Iniciar o backend

Ainda dentro da pasta `backend`, execute:

```bash
npm run dev
```

O servidor será iniciado em:

`http://localhost:3333`

Mantenha esse terminal aberto enquanto utilizar o sistema.

### 5. Instalar e iniciar o frontend

Abra um segundo terminal na pasta principal do projeto.

Entre na pasta do frontend:

```bash
cd Vitrine-academy-frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o frontend:

```bash
npm run dev
```

O frontend será disponibilizado em:

`http://localhost:5173`

Acesse esse endereço pelo navegador para utilizar a plataforma.

## Acesso de demonstração

O banco de dados acompanha um usuário de demonstração com informações e registros previamente cadastrados.

| Campo | Informação |
|---|---|
| E-mail | portfolio-julio@gmail.com |
| Senha | meuportfolio2026 |

## Observações

- O backend utiliza o banco de dados MySQL.
- Os arquivos enviados pelos usuários são armazenados em `backend/public/uploads/`.
- A pasta de uploads acompanha os arquivos de demonstração do projeto.
- O arquivo `banco.sql` contém a estrutura e os dados utilizados na demonstração.
- O arquivo `.env` contém informações locais e não deve ser enviado ao repositório.
- O arquivo `.env.example` apresenta o modelo de configuração necessário para executar o projeto.
- O comando `npm run setup` deve ser utilizado apenas na configuração inicial do banco de dados.

---

**Vitrine Academy**

Projeto acadêmico desenvolvido para organização e acompanhamento da trajetória escolar.