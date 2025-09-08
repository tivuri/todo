import fs from 'fs'
import path from 'path'
import { pool } from './ds.js'
import jwt from 'jsonwebtoken'
import { hash } from 'bcrypt'


const __dirname = import.meta.dirname

const initializeTestDb = async () => {
    
    try {
        const sql= fs.readFileSync(path.resolve(__dirname, "../todo.sql"), "utf-8")
        await pool.query(sql)
        console.log("Test database initialized succesfully")
    } catch (err) {
        console.error("Error initializin test database:", err)
        throw err
    }
}
    

const insertTestUser = async(user) => {
    hash(user.password, 10, (error, hashedPassword) => {
        if (error) {
            console.error('Error hashing password:', error)
            return
        }

        pool.query('INSERT INTO account (email, password) VALUES ($1, $2)',
        [user.email, hashedPassword],
        (error, result) => {
        if (error) {
                console.error('Error inserting test user', error)
        } else {
            console.log('Test user inserted succesfully')
        }
        }
    )
    })
}

const getToken = (user) => {
    return jwt.sign({ email: user.email }, process.env.JWT_SECRET_KEY)
}

export { initializeTestDb, insertTestUser, getToken }