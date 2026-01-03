import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Pool é um conjunto de conexões prontas para uso (melhora performance)
export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT as string),
});