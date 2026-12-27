# Assignment 2 — Products API

- Full name: Nurlybek Anuar
- Group: SE-2534
- Last digit of student ID: 4
- Variant: 4 (Products)

## Run

Use Node.js 22 or newer and npm.

```sh
npm install
npm start
```

For automatic restarts, use `npm run dev` instead of `npm start`. The default address is `http://localhost:3000`. Set `PORT` to change the port.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | / | API information |
| GET | /api/products | List products, optionally filtered by category (e.g. `?category=electronics`, case-insensitive exact match) |
| GET | /api/products/:id | Get one product |
| POST | /api/products | Create a product |
| PUT | /api/products/:id | Replace a product |
| PATCH | /api/products/:id | Update selected fields |
| DELETE | /api/products/:id | Delete a product |

## Architecture

Middleware assigns a request ID, starts the logger and parses JSON. The router matches the method and path and runs validation for POST, PUT and PATCH using the model's rules. The controller calls the model, which reads and writes `data/products.json` asynchronously. The controller sends the HTTP status and response, and Express forwards thrown errors to the final error handler.

## What Express replaced

- Router methods replace manual method and path checks.
- `req.params.id` replaces the regular expression used to extract an ID.
- `req.query.category` replaces manual URL and query parsing.
- `express.json()` replaces reading stream chunks and parsing the request body.
- `res.json()` replaces manual JSON serialization and content type headers.
