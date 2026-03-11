import { useContext, useEffect, useState } from "react"
import { replace, useNavigate, useSearchParams } from "react-router-dom"
import { AuthContext } from "../../../context/AuthProvider"

const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')


    const { login } = useContext(AuthContext)

    const navigate = useNavigate();

    const [isValid, setIsValid] = useState(username != '' || password != '')

    //declaring stateful variable using useState()
    //useState uses array-destructuring synatx offered by ES-6
    const [message, setMessage] = useState('Login Pending....')
    const [params] = useSearchParams();

    useEffect(() => {
        if (params.get('message'))
            setMessage(params.get('message'))
        else
            setMessage('Login Pending....')
    }, [params.get('message')])

    const handleFormSubmission = async (e) => {
        e.preventDefault();

        const success = await login(username, password);
        if (success) {
            localStorage.setItem('username', username);
            setMessage('Login Success')
            navigate('/products', { replace: true })
        }
        else {
            setMessage("Bad Credentials")
        }
    }
    const loginJsx = (
        <div className="auth-container">
            <h2>Login</h2>
            <form onSubmit={(e) => handleFormSubmission(e)}>
                <input type="text" placeholder="Username" autoComplete="username"
                    onChange={(e) => {
                        if (e.target.value != '') {
                            setUsername(e.target.value);
                            setIsValid(true)
                        }
                        else {
                            setIsValid(false)
                        }
                    }} /><br />
                <input type="password" placeholder="Password" autoComplete="password"
                    onChange={(e) => setPassword(e.target.value)} /><br />
                <input type="submit" disabled={!isValid} value="Login" />
            </form>
            <p>{message}</p>
        </div>
    );

    return <>{loginJsx}</>
}

export default Login