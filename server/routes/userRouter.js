import { pool } from '../helper/ds.js'
import { Router } from 'express'
import { compare, hash } from 'bcrypt'
import jwt from 'jsonwebtoken'


const { sign } = jwt

const router = Router()

router.post('/signup', (request, response, next) => {
    const { user } = request.body

    if (!user || !user.email || !user.password) {
        const error = new Error('Email and password are required')
        return next(error)
    }

    hash(user.password, 10, (error, hashedPassword) => {
        if (error) return next(error)

        pool.query('INSERT INTO account (email, password) VALUES ($1, $2) RETURNING *',
        [user.email, hashedPassword],
        (err, result) => {
            if (err) {
                return next (err)
            }
            response.status(201).json({ id: result.rows[0].id, email: user.email })
        })
    })
})

router.post('/signin', (request, response, next) => {
    const { email, password } = request.body
    if (!email || !password) {
        const error = new Error('Email and password are required')
        error.status = 400
        return next(error)
    }
    pool.query('SELECT * FROM account WHERE email = $1', [user.email], (error, result) => {
        if (error) return next(error)
        
        if (result.rows.length === 0) {
            const error = new Error('User not found')
            error.status = 404
            return next(error)
        }
        
        const dbUser = result.rows[0]

        compare(user.password, dbUser.password, (error, isMatch) => {
            if(error) return next(error)

            if(!isMatch) {
                const error = new Error('Invalid password')
                error.status = 401
                return next (error)
            }    
        
        const token = sign({ user: dbUser.email }, process.env.JWT_SECRET_KEY)
        response.status(200).json({
            id: dbUser.id,
            email: dbUser.email,
            token
        })

        })
    })
})

export default router