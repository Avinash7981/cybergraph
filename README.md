# Cybergraph

[Open the graph visualizer](https://cybergraph-avinash7981.onrender.com)

Cybergraph is an interactive graph theory project for exploring traversal and shortest-path algorithms on manually drawn graphs. The client uses React Flow and TypeScript. Express and Prisma store the graphs for each account.

## Try the demo

1. Choose **Register** and use a fictional email and disposable password.
2. Create a graph and give it a name.
3. Add a few sample vertices and connect them. Compare traversal order with weighted path cost.

Use fictional examples only. The public instance starts with an empty SQLite database. Storage and sessions can reset when the service restarts. Do not rely on it for permanent storage.

## Reproduce the demo

Use Node.js 22 and npm in a POSIX shell.

```sh
(cd client && npm ci --legacy-peer-deps && npm run build)
cd server
npm ci
touch prisma/demo.db
DATABASE_URL=file:./demo.db npx prisma db push --schema prisma/demo.prisma
npm run build
node demo.cjs
```

Open [localhost](http://localhost:3001/). The Express process serves the Vite build and the API together. The demo generates a fresh signing secret at startup. Keep the database file and credentials out of Git.

## Development and tests

The original PostgreSQL schema remains in `server/prisma/schema.prisma`. To use it, set a private `DATABASE_URL` and `JWT_SECRET`, generate the client with `npm run db:generate`, then use the development scripts in the client and server directories. Run `npm test` in `server/` for the algorithm tests.

The demo uses `server/prisma/demo.prisma` instead. Regenerate the Prisma client when switching schemas.
