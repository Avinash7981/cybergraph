# Cybergraph

[Open the graph visualizer](https://cybergraph-avinash7981.onrender.com)

Draw a weighted graph and compare breadth-first search, depth-first search and Dijkstra’s shortest paths.

![Cybergraph — The editor connects six fictional campus locations with seven directed edges.](docs/screenshots/cybergraph.png)

*The editor connects six fictional campus locations with seven directed edges.*

## Technology stack

| Layer | Technology | Role |
| --- | --- | --- |
| Graph editor | React 18, TypeScript and React Flow | Render manually created vertices and edges |
| Client tooling | Vite 6, Tailwind CSS 4, Axios and React Router | Build the interface and call the same-origin API |
| Server | Express 4, bcrypt and signed HTTP-only cookies | Authenticate users and manage graph ownership |
| Storage | Prisma 6, SQLite and PostgreSQL | Use SQLite for the hosted demo and PostgreSQL for separate development |
| Tests and hosting | Vitest and Render | Exercise graph algorithms and host the application |

## How it works

The [client API](client/src/services/api.ts) sends requests to Express. The [server entry point](server/src/index.ts) checks the session before loading private graph data. Prisma stores the graph, vertices and weighted edges. The [algorithm modules](server/src/algorithms/) operate on those supplied inputs.

### A small example

Draw three fictional vertices A, B and C. Give A → C a cost of 8 and give A → B and B → C a cost of 2 each. Breadth-first search reaches C directly in one hop. Dijkstra’s algorithm prefers the two-edge path with total cost 4. Depth-first search explores one branch at a time, so its visit order depends on the adjacency order.

Use these examples to compare reachability, hop count and weighted cost. The demo needs no connection to a real network.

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

## Checks and troubleshooting

Register a disposable profile and create a sample graph. Reload the graph list and confirm it still appears in the same session. To run the focused algorithm suite, use `cd server && npm test -- tests/algorithms.test.ts` from the root.

If the API cannot find a table after switching database modes, check which Prisma schema generated the active client. Restarting the demo invalidates the temporary signing secret, so a new sign-in may be required.
