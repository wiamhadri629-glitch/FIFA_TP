import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const users = useSelector((state) => state.auth.users);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    function hSubmit(e) {
        e.preventDefault();

        const user = users.find(
            (u) => u.username === username && u.password === password
        );

        if (user) {
            dispatch({
                type: "LOGIN",
                payload: user
            });

            navigate("/");
        } else {
            setError("login ou mot de passe n’est pas valide");
        }
    }

    return (
        <div className="login-container">
            <h2>Login</h2>

            <form onSubmit={hSubmit}>
                <label>Username:</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <label>Password:</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p>{error}</p>}

                <button type="submit">Login</button>
            </form>

            <p>
                Si vous n’êtes pas inscrit,
                <Link to="/register"> inscrivez-vous maintenant !!!</Link>
            </p>
        </div>
    );
}

export default Login;