import { DataSource } from 'typeorm';
import mongoose from 'mongoose';
import { User } from '../models/pg/user.model';

// PostgreSQL (Prisma hoặc TypeORM)
export const pg = new DataSource({
  type: 'postgres',
  host: process.env.PG_HOST,
  port: 5432,
  username: process.env.PG_USER,
  password: process.env.PG_PASS,
  database: process.env.PG_DB,
  entities: [User],
  synchronize: true,
});

// MongoDB (Mongoose)
export const mongo = async () => {
  await mongoose.connect(process.env.MONGO_URI as string);
  console.log('Connected to MongoDB');
};
