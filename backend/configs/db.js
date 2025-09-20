import {neon} from '@neondatabase/serverless'; 

const sql = neon(`${process.env.DATABASE_URL}`)

console.log("connected successfully")
export default sql;