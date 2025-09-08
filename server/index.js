import express from 'express'
import cors from 'cors'
import todoRouter from './routes/todoRouter.js'
import userRouter from './routes/userRouter.js'


const port = process.env.PORT


const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: false}))


app.use('/', todoRouter)
app.use('/user', userRouter)

app.listen(port, () => {
    console.log("Server running in http://localhost:3001")
})

app.use((err,request,response,next) => {
    const statusCode = err.status || 500
    response.status(statusCode).json({
        error: {
            message: err.message,
            status: statusCode
        }
    })
})

