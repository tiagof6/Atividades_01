# Atividades FATEC - Desenvolvimento Web I

Este repositório contém a resolução das 8 atividades práticas da disciplina de **Desenvolvimento Web I** (e Algoritmos em TypeScript), sob orientação do Prof. Arley.

A estrutura foi projetada para ser modular e portátil, permitindo que você clone e execute os projetos tanto em seu computador pessoal quanto nos computadores da faculdade.

---

## 📁 Estrutura de Pastas

```text
fatec_exer/
│
├── atividade1_express/            # Atividade 1: Servidor Express e páginas estáticas (Flexbox)
├── atividade2_viacep/             # Atividade 2: Consulta de CEP via API ViaCEP
├── atividade3_usuarios/           # Atividade 3: CRUD de Usuários com PostgreSQL
├── atividade4_megasena_cadastro/  # Atividade 4: Cadastro de jogos da Mega-Sena no PostgreSQL
├── atividade5_megasena_consulta/  # Atividade 5: Consulta de resultados da Mega-Sena a partir de CSV e PostgreSQL
├── atividade6_algoritmos/         # Atividade 6: 10 Exercícios de Algoritmos em TypeScript
├── atividade7_algoritmos/         # Atividade 7: 5 Exercícios de Algoritmos em TypeScript
├── atividade8_fila/               # Atividade 8: Gerenciador de filas preferencial e normal (CLI)
│
├── logos/                         # Imagens compartilhadas (CPS, DSM, FATEC)
├── megasena.csv                   # Base de dados original da Mega-Sena
└── .gitignore                     # Arquivo de exclusão para Git
```

---

## 🚀 Requisitos para Execução

Antes de executar os projetos, garanta que você possui os seguintes programas instalados:

1. **Node.js** (versão 18 ou superior) e **npm**
2. **PostgreSQL** (necessário para as Atividades 3, 4 e 5)

---

## 🛠️ Como Executar Cada Atividade

Acesse a pasta da atividade desejada via terminal:

### 🌐 Atividades Web (1, 2, 3, 4 e 5)
1. Entre na pasta: `cd atividadeX_nome`
2. Instale as dependências: `npm install`
3. Crie e configure o arquivo `.env` (se houver, baseado no `.env.example`).
4. Execute o servidor em modo de desenvolvimento: `npm run dev`
5. Abra no seu navegador: `http://localhost:3000` (ou a porta especificada no `.env`).

*Nota especial para a **Atividade 5** (Mega-Sena CSV):*
Antes de rodar o servidor, inicialize o banco de dados e semeie as informações rodando:
```bash
npm run db:init
```

### ☕ Atividades de Algoritmos (TypeScript) (6 e 7)
1. Entre na pasta: `cd atividadeX_algoritmos`
2. Instale as dependências: `npm install`
3. Execute o validador com todos os casos de teste:
```bash
npm start
```

### 📟 Atividade 8 - Fila Preferencial (CLI)
1. Entre na pasta: `cd atividade8_fila`
2. Instale as dependências: `npm install`
3. Inicie o menu interativo no terminal:
```bash
npm start
```

---

## 🗄️ Configuração do PostgreSQL para as Atividades 3, 4 e 5

Nas pastas correspondentes, você precisará configurar o arquivo `.env` com os dados de conexão do seu banco de dados PostgreSQL. Por padrão:

```env
PORT=3000
POSTGRES_HOST=localhost
POSTGRES_USER=postgres
POSTGRES_PASSWORD=sua_senha_do_postgres
POSTGRES_DB=bdaula
POSTGRES_PORT=5432
```

As queries de criação de tabela estão contidas no código-fonte de cada atividade ou, no caso da Atividade 5, o banco é criado automaticamente ao executar `npm run db:init`.
