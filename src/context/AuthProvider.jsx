import { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = (props) => {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const register = async (username, email, password) => {
        try {
            const response = await fetch('http://localhost:8000/users/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await response.json();
            if (!response.ok) {
                alert(data.error || 'Registration failed');
                return false;
            }
            alert('Registration successful! Please login.');
            return true;
        } catch (error) {
            console.error('Registration error:', error);
            return false;
        }
    }

    const logout = () => {
        setIsLoggedIn(false)
    }

    const login = async (username, password) => {
        try {
            const response = await fetch('http://localhost:8000/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ username, password })
            });
            const data = await response.json();
            if (response.ok) {
                setIsLoggedIn(true);
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    }

    return (
        <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, register, login, logout }}>
            {props.children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;