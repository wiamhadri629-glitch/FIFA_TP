import { useSelector } from "react-redux";

function Home() {
    const user = useSelector((state) => state.auth.user);

    return (
        <div>
            <h1>Accueil</h1>

            <h2>
                Bienvenue {user ? user.prenom : ""} !
            </h2>

            <p>
                Bienvenue dans l'application FIFA.
            </p>
        </div>
    );
}

export default Home;