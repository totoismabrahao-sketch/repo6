import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const distPath = resolve(__dirname, 'dist', 'public');
app.use(express.static(distPath));

app.use('*', (_req, res) => {
  res.sendFile(resolve(distPath, 'index.html'));
});

const port = parseInt(process.env.PORT || '5000', 10);

app.listen({
  port,
  host: '0.0.0.0',
}, () => {
  console.log(`Server running on port ${port}`);
});
