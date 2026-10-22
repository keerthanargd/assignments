import { Client } from "pg";
import config from '../config/config.json' with {type: 'json'}
import { horrormovieslist } from "./queries.ts";

export class dbcommons {

    async getData(query: string): Promise<any> {

        const dbconfig = new Client({
            host: config.db.host,
            port: config.db.port,
            user: config.db.user,
            password: config.db.password,
            database: config.db.database

        })
        await dbconfig.connect();

        const data = await dbconfig.query(query);

        await dbconfig.end();

        return data.rows;
    }


}
let db = new dbcommons();

console.log(await db.getData(horrormovieslist));