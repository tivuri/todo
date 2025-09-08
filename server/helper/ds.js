import pkg from 'pg'
import dotenv from 'dotenv'


const environment = process.env.NODE_ENV || 'development'

dotenv.config()

const port = process.env.port

const { Pool } = pkg

const openDb = () => {
    const pool = new Pool({
        user: process.env.DB_USER,  //nämä voi katsoa SQL shellistä jos ei toimi
        host: process.env.DB_HOST, //nämä voi katsoa SQL shellistä jos ei toimi
        database: environment === "development" ? process.env.DB_NAME:
            process.env.TEST_DB_NAME,
        password: process.env.DB_PASSWORD, // omasalasana
        port: process.env.DB_PORT  //nämä voi katsoa SQL shellistä jos ei toimi
    })
    return pool
}

const pool = openDb()

export { pool }