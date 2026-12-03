# EXPRESS AUTH API

### Built with

- typescript
- express
- dotenv
- Bcrypt
- jsonwebtoken
- cors
- mysql2

See more about me in [totalo.fun](https://totalo.fun)

## How to use

#### Prerequisites

- Install [Docker](https://www.docker.com/)
- Have an [Internet connection](https://en.wikipedia.org/wiki/Internet)

#### Steps

1. git clone https://github.com/totalox/api-mysql2.git
2. Create `.env in root directory and configure`
3. Execute `docker compose up --build -d`
4. Execute `npm install`
5. Execute `npm run dev`

## API requests

The base URL is `http://localhost:5000` by default. If the `PORT` environment variable is configured, use the port defined there.

Send the request bodies below as JSON (`Content-Type: application/json`).

### Sign up

`POST /signup`

```json
{
  "usuario": "joao",
  "senha": "senha123"
}
```

The signup endpoint returns the created user. The password must contain at least 4 characters.

### Sign in

`POST /signin`

```json
{
  "usuario": "joao",
  "senha": "senha123"
}
```

The response contains a JWT token. Use this token to access the protected route.

### List users

`GET /users`

In Postman, open the **Authorization** tab, select **Bearer Token**, and paste the token received when signing in. Alternatively, send the header:

```http
Authorization: Bearer YOUR_TOKEN
```

Example response:

```json
[
  {
    "id": 1,
    "usuario": "joao",
    "criado_em": "2026-12-03T08:00:00.000Z"
  }
]
```

The token expires after 1 hour. Without a valid token, the protected route returns `401 Unauthorized`.
