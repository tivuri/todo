import { pool } from '../helper/ds.js'
import { Router } from 'express'

const router = Router()

router.get('/', (request, response, next) => {
    

    pool.query('SELECT * FROM task', (error, result) => {
        if(error) {
            return next (err)
        }
           response.status(200).json(result.rows || []) 
    })
})


router.post('/create', (request, response, next) => {
    
    const { task } = request.body

    if(!task) {
        return response.status(400).json({error: 'Task is required'})
    }

    pool.query('insert into task (description) values ($1) returning *', [task.description],
        (err, result) => {
            if(err) {
                return response.status(500).json({error: err.message})
            }
                response.status(201).json({id: result.rows[0].id, description: task.description})
        })
})


router.delete('/delete/:id', (request, response, next) => {

    const { id } = request.params

    pool.query('delete from task WHERE id = $1',
    [id],
    (err, result) => {
        if(err) {
            return next(err)
        }
        if(result.rowCount === 0) {
            const error = new Error('Task not found')
            error.status = 404
            return next(error)
        }
        return response.status(200).json({id:id})
    })
})

export default router