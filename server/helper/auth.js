import jwt from 'jsonwebtoken'

const { verify } = jwt

const auth = (request, response, next) => {
    
    const authHeader = request.headers["authorization"]
    //console.log("AUTH HEADER:", request.headers["authorization"])
    const token = authHeader && authHeader.split(" ")[1]
    
    
    if(!authHeader) {
        return response.status(401).json({ message: 'No token provided' })
    }

    

    verify(token, process.env.JWT_SECRET_KEY, (error, decoded) => {
        if(error) {
            return response.status(401).json({ message: 'Failed to authenticate token' })
        }
        request.user = decoded
        next()
    })
}

export { auth }