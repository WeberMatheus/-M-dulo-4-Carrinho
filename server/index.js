// 🔒 NÚCLEO. Monta o Express e carrega os módulos automaticamente.
import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import './db.js';
import { fail } from './http.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

// Carrega server/modules/*/routes.js (pastas começando com "_" são ignoradas).
// Se um módulo tiver erro, ele é pulado e o resto continua funcionando.
const modulesDir = path.join(__dirname, 'modules');
for (const name of fs.readdirSync(modulesDir).sort()) {
  if (name.startsWith('_')) continue;
  const file = path.join(modulesDir, name, 'routes.js');
  if (!fs.existsSync(file)) continue;
  try {
    const { default: router } = await import(pathToFileURL(file).href);
    app.use('/api', router);
    console.log(`  ok  módulo carregado: ${name}`);
  } catch (err) {
    console.error(`  ERRO no módulo "${name}":`, err.message);
  }
}

app.use('/api', (req, res) => fail(res, 404, 'Rota da API não encontrada.'));
app.use(express.static(publicDir));
app.use((req, res) => res.status(404).sendFile(path.join(publicDir, '404.html')));

// Erros inesperados (JSON inválido, exceções nas rotas...)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return fail(res, 400, 'JSON inválido.');
  console.error(err);
  fail(res, 500, 'Erro interno do servidor.');
});

app.listen(PORT, () => console.log(`\nMercadinho do Bairro: http://localhost:${PORT}\n`));
