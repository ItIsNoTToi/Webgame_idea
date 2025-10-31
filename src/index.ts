import 'reflect-metadata';
import express from "express";
import { pg, mongo } from './config/db';
import indexRoutes from "../src/routes/index";

async function bootstrap() {
  console.log('---');

  try {
    await pg.initialize();
    console.log('Connected to Postgres');
  } catch (err) {
    console.error('Postgres connection error:', err);
  }

  try {
    await mongo();
  } catch (err) {
    console.error('Mongo connection error:', err);
  }

  const app = express();
  const port = process.env.PORT || 3000;

  app.use(indexRoutes);

  app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
  });
}

bootstrap();
