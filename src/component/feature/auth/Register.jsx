import { useContext, useState } from "react"
import { AuthContext } from "../../../context/AuthProvider";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { register } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleFormSubmission = async (e) => {
        e.preventDefault();
        const success = await register(username, email, password);
        if (success) {
            navigate('/login');
        }
    }

    const registerjsx = (
        <div className="auth-container">
            <h2>Register</h2>
            <form onSubmit={(e) => handleFormSubmission(e)}>
                <input type="text" placeholder="Username" autoComplete="username"
                    onChange={(e) => setUsername(e.target.value)} /><br />
                <input type="email" placeholder="Email" autoComplete="email"
                    onChange={(e) => setEmail(e.target.value)} /><br />
                <input type="password" placeholder="Password" autoComplete="password"
                    onChange={(e) => setPassword(e.target.value)} /><br />
                <input type="submit" value="Register" />
            </form>
        </div>
    );

    return (
        <>{registerjsx}</>
    )
}

export default Register