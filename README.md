# Policy Service

Small Express + MongoDB service that manages insurance policies. This is the
backend for the policy admin area. The platform is stable; changes here are
incremental.

## Stack

- Node.js 24
- Express
- MongoDB (via Mongoose)
- Docker Compose (MongoDB)

## Running locally

1. Start MongoDB:
   ```
   docker compose up -d
   ```
2. Create your env file:
   ```
   cp .env.example .env
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Seed sample policies:
   ```
   npm run seed
   ```
5. Start the API (also starts the local pricing mock — see below):
   ```
   npm run dev
   ```

The API listens on http://localhost:3000.

## Endpoints

- `GET /health`
- `GET /policies` — list policies
- `GET /policies/:id` — fetch a single policy
- `POST /policies` — create a policy
  (body: `policyNumber`, `holderName`, `dob`, `coverageAmount`, `risk_class`, `productType`)

All monetary amounts in API responses are returned in US dollars.

## Pricing provider

Premiums are priced by the **Acme Quote API**. For local development a mock of
that service runs at the URL in `QUOTE_API_URL` (started automatically by
`npm run dev`). The full request/response contract is documented in
[`openapi/quote-api.yaml`](openapi/quote-api.yaml).
