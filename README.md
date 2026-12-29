# L'électronique, pas à pas

Un cours d'électronique progressif, rédigé en Markdown dans `contenu/`, et le site qui le présente.
Architecture reprise du projet `universe_knowledge`.

```bash
npm install
npm start          # http://localhost:4201
npm test
npm run build
npm run serve:ssr  # sert le build sur http://localhost:4010
```

Avec Docker :

```bash
docker build -t cours-electronique .
docker run --rm -p 4010:4010 cours-electronique  # http://localhost:4010
```

Pédagogie, rédaction et architecture : voir [CLAUDE.md](CLAUDE.md).
