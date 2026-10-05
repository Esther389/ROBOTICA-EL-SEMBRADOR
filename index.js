@"
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a la base de datos de Prisma
const pool = new Pool({
  connectionString: 'postgres://2854da9e18030a9147159e4f50ae2359877154a00ebb03471e2c3e07093a1490:sk_6izh1KFnUg5jGnRbpJifb@db.prisma.io:5432/postgres?sslmode=require',
  ssl: { rejectUnauthorized: false }
});

// Crear la tabla automáticamente
pool.query(`
  CREATE TABLE IF NOT EXISTS respuestas (
    id SERIAL PRIMARY KEY,
    alumno TEXT,
    tema TEXT,
    datos JSONB,
    creado_en TIMESTAMP DEFAULT NOW()
  )
`).catch(err => console.error('Error creando tabla:', err));

app.post('/guardar', async (req, res) => {
  try {
    const { alumno, tema, respuestas } = req.body;
    await pool.query(
      'INSERT INTO respuestas (alumno, tema, datos) VALUES (\$1, \$2, \$3)',
      [alumno || 'Anónimo', tema || 'General', JSON.stringify(respuestas)]
    );
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error guardando' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor en puerto 3000'));
"@ | Out-File -Encoding utf8 index.js