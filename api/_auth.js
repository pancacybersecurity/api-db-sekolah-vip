import crypto from 'node:crypto';
import { db } from './_db.js';
import { ensureSchema } from './_schema.js';
export const COOKIE='sda_session';
export const hash=v=>crypto.createHash('sha256').update(v).digest('hex');
export function cookie(token,maxAge=43200){return `${COOKIE}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`}
export async function validSession(req){
 await ensureSchema();
 const raw=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
 if(!raw || raw.length<40) return false;
 const r=await db().query('SELECT 1 FROM app_sessions WHERE token_hash=$1 AND expires_at>NOW()',[hash(raw)]);
 return r.rowCount>0;
}
export function passwordHash(password,salt=crypto.randomBytes(16).toString('hex')){
 const derived=crypto.scryptSync(password,salt,64).toString('hex'); return `scrypt$${salt}$${derived}`;
}
export function verifyPassword(password,stored){
 const [algo,salt,expected]=String(stored||'').split('$'); if(algo!=='scrypt'||!salt||!expected)return false;
 const actual=crypto.scryptSync(password,salt,64); const target=Buffer.from(expected,'hex'); return actual.length===target.length&&crypto.timingSafeEqual(actual,target);
}
