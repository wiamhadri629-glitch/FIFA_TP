import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

function Logout() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch({ type: "LOGOUT" });
        navigate("/login");
    }, [dispatch, navigate]);

    return <p>Déconnexion...</p>;
}

export default Logout;