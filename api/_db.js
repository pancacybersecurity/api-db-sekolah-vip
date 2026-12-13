import pg from 'pg';
const { Pool } = pg;
let pool;
export function db(){
  const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_URL_NON_POOLING;
  if(!connectionString) throw new Error('Database belum terhubung. Hubungkan Neon dari Vercel Marketplace.');
  if(!pool) pool = new Pool({connectionString, ssl:{rejectUnauthorized:false}, max:3, idleTimeoutMillis:10000, connectionTimeoutMillis:10000});
  return pool;
}
