import 'dotenv/config';
import {drizzle} from 'drizzle-orm/node-postgres';
import {migrate} from  'drizzle-orm/node-postgres/migrator';
import { error } from 'node:console';
import {Client} from 'pg';

const client = new Client({
    connectionString: process.env.DATABASE_URL,
});

const main = async () => {
   try{
    console.log('migration started');
    await client.connect();
    const db = drizzle(client);
    await migrate(db, {migrationsFolder: './drizzle'});
    console.log('migration finished');
    }catch(err){
        console.error('migration failed', err);
   }
}

main();