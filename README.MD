# Secure Auth API (NestJS + Drizzle + Postgres)

Este repositório implementa um sistema de autenticação seguro com arquitetura DDD e Clean Architecture.

## Arquitetura do Projeto
O código está organizado em módulos e camadas separadas:

- `src/modules/auth`
  - `domain` — entidades, contratos e regras de negócio.
  - `application` — casos de uso para registro e autenticação.
  - `infrastructure` — implementação de JWT, hash de senha e conexão com banco.
  - `presentation` — controllers e exposição de rotas.
- `src/modules/users`
  - `domain` — entidade `User` e contrato `UserRepository`.
  - `infrastructure` — implementação Drizzle para persistência PostgreSQL.
- `src/db` — configuração do cliente PostgreSQL e schema Drizzle.
- `src/main.ts` — bootstrap do NestJS, validação global e Swagger.

## Requisitos de Segurança Aplicados
- Argon2id para hashing de senha, com parâmetros de custo adequados.
- Pepper secreto aplicado antes do hash da senha para proteger contra vazamentos de banco.
- Salt automático gerado pelo Argon2.
- Validação de entrada com `class-validator` e `ValidationPipe` global.
- Autenticação JWT com token Bearer e expiração configurável.
- Documentação Swagger disponível em `/api/docs`.
- Prefixo global de rota em `/api`.

## Como rodar
1. Instale dependências
```bash
npm install
```
2. Inicie o banco de dados
```bash
docker-compose up -d
```
3. Crie o `.env`
```env
DATABASE_URL=postgres://auth_user:auth_password@localhost:5432/auth_db
APP_PEPPER=uma_string_secreta_e_muito_longa_aqui
JWT_SECRET=uma_chave_jwt_muito_secreta
JWT_EXPIRES_IN=1h
```
4. Execute as migrações
```bash
npx drizzle-kit push
```
5. Inicie a aplicação
```bash
npm run start:dev
```

## Endpoints
- `POST /api/auth/register` — registrar usuário
- `POST /api/auth/login` — autenticar usuário e receber JWT
- `GET /api/auth/profile` — obter perfil autenticado (Bearer token)

## Observações
- Use um `APP_PEPPER` forte e único por ambiente.
- Nunca commite `.env` ou segredos no repositório.
- A persistência de usuários está implementada com Drizzle ORM e PostgreSQL.
