import fs from 'node:fs';
import { db } from './_db.js';
let ready;
export async function ensureSchema(){
 if(!ready) ready=(async()=>{const sql=fs.readFileSync(new URL('../sql/schema.sql',import.meta.url),'utf8'); await db().query(sql)})();
 try{return await ready}catch(e){ready=null;throw e}
}
