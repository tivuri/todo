import { request, response } from 'express'
import { insertTask, selectAllTasks } from '../models/task.js'
import { ApiError } from '../helper/apiError.js'

const getTasks = async (request, response, next) => {
    try {
        const result = await selectAllTasks()
        return response.status(200).json(result.rows || [])
    } catch (error) {
        return next(error)
    }
}

const postTask = async (request, response, next) => {
    const { task } = request.body
    try {
        if(!task || !task.description || task.description.trim().lenght === 0) {
           return next(new ApiError('Task description is required', 400))
           
            /* const error = new Error('Task description is required')
            error.status = 400
            return next(error) */
        }
        const result = await insertTask(task.description)
        return response.status(201).json({id: result.rows[0].id, description: result.rows[0].description})
    } catch (error) {
        return next (error)
    }
    
}

export { getTasks, postTask }