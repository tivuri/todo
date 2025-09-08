import { Link,useNavigate } from "react-router-dom"
import { useUser } from '../context/useUser.jsx'

export const AuthenticationMode = Object.freeze({
    SignIn: 'Login',
    SignUp: 'SignUp'
})

export default function Authentication({AuthenticationMode}) {
    const { user, setUser, signUp, signIn} = useUser()
    const navigate = useNavigate()
    
    const handleSubmit = async(e) => {
        e.preventDefault()

        const signFunction = AuthenticationMode === AuthenticationMode.SignUp ?
        signUp : signIn

        signFunction().then(response => {
            navigate(AuthenticationMode === AuthenticationMode.SignUp ? '/signin' : '/')
        })
        .catch(error => {
            alert(error)
        })
    }
    
    
    
    return (
        <div>
            <h3>{AuthenticationMode === AuthenticationMode.SignIn ? 'Sign In' : 'Sign Up'}</h3>
            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input placeholder='Email'
                value={user.email}
                onChange={e => setUser({...user,email: e.target.value})
                } />
                <label>Password</label>
                <input placeholder='Password'
                 type='password' value={user.password} 
                 onChange={e => setUser({...user,password: e.target.value})} />
                <button type='submit'>{AuthenticationMode === AuthenticationMode.SignIn ? 'Login' : 'Submit'}</button>
                <Link to={AuthenticationMode === AuthenticationMode.SignIn ? '/signup': '/signin'}>
                {AuthenticationMode === AuthenticationMode.Signin ? 'No account? Sign up' : 'Already signed up? Sign in'}
                </Link>
            </form>
        </div>
    )
}