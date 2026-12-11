# Backend

Express + MongoDB API for the class project.

## Requirements

- Bun or Node.js
- MongoDB running locally (default: `mongodb://127.0.0.1:27017`)

## Run

```bash
bun install
bun run start
```

The server uses these defaults (override with environment variables):

- `PORT=3000`
- `MONGO_URL=mongodb://127.0.0.1:27017`
- `DB_NAME=class_demo`
- `CLIENT_ORIGIN=http://localhost:5173`
