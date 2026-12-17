# PharmaSim – Interface React + TypeScript

## Développement (rechargement à chaud)
1. Lancer le serveur Java (`Main.java`) → API sur http://localhost:8080/api
2. `cd frontend && npm install && npm run dev` → http://localhost:5173 (proxy /api vers 8080)

## Production
`npm run build` génère l'interface dans `src/main/resources/web/`,
servie par Grizzly sur http://localhost:8080/ (aucun changement Java nécessaire).
