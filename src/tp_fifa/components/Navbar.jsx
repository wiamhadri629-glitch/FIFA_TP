import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

function Navbar() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    function handleLogout() {
        dispatch({ type: "LOGOUT" });
        navigate("/login");
    }

    return (
        <nav>
            <Link to="/">FIFA App</Link>
            <Link to="/about">À propos</Link>
            <Link to="/leagues">Championnats</Link>
            <Link to="/clubs">Clubs</Link>
            <Link to="/matchs">Matchs</Link>
            <Link to="/players">Joueurs</Link>

            <button onClick={handleLogout}>Déconnexion</button>
        </nav>
    );
}

export default Navbar;