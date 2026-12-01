import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Clubs() {
    const clubs = useSelector((state) => state.clubs);

    return (
        <div>
            <h1>Liste des clubs</h1>

            <Link to="/addclub">
                Ajouter un club
            </Link>

            <h3>
                Nombre total des clubs : {clubs.length}
            </h3>

            <div>
                {clubs.map((club) => (
                    <div key={club.id}>
                        <img
                            src={club.logo}
                            alt={club.name}
                            width="100"
                        />

                        <h2>{club.name}</h2>

                        <Link to={`/clubs/${club.id}/edit`}>
                            Modifier
                        </Link>

                        <Link to={`/clubs/${club.id}`}>
                            Détails
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Clubs;