import { useState } from 'react'
import { UserContext } from './UserContext.jsx'
import axios from 'axios'

export default function UserProvider({children}) {
    const userFromStorage = sessionStorage.getItem('user')
    const [user, setUser] = useState(userFromStorage ? JSON.parse(userFromStorage) : {email: "", password: ""})

    //console.log("VITE_API_URL:", import.meta.env.VITE_API_URL)

    const signUp = async() => {
        const headers = {headers: {'Content-Type': 'application/json'}}
        console.log("POST to:", `${import.meta.env.VITE_API_URL}/user/signin`)
        console.log("Payload:", user)
        await axios.post(`${import.meta.env.VITE_API_URL}/user/signup`, user, headers)
        setUser({ email: "", password: ""})
    }

    const signIn = async() => {
        const headers = {headers: {'Content-Type': 'application/json'}}

        console.log("POST to:", `${import.meta.env.VITE_API_URL}/user/signin`)
        console.log("Payload:", user)

        const response = await axios.post(`${import.meta.env.VITE_API_URL}/user/signin`, user, headers)
        setUser(response.data)
        sessionStorage.setItem('user', JSON.stringify(response.data))
    }

    return (
        <UserContext.Provider value={{user,setUser,signUp, signIn}}>
        {children}
        </UserContext.Provider>
    )
}