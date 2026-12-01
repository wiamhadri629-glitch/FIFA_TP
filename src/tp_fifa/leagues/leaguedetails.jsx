import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function EditDetailsLeague() {
    const { id } = useParams();

    const leagues = useSelector((state) => state.leagues);
    const clubs = useSelector((state) => state.clubs);
    const matchs = useSelector((state) => state.matchs);

    const league = leagues.find(
        (league) => league.id === Number(id)
    );

    if (!league) {
        return <h2>Championnat introuvable</h2>;
    }

    const nbClubs = clubs.filter((c) => c.leagueId === league.id).length;
    const nbMatchs = matchs.filter((m) => m.leagueId === league.id).length;

    return (
        <div>
            <h1>Détails du championnat</h1>

            <h2>{league.name}</h2>

            <p>Pays : {league.country}</p>

            <p>Saison : {league.season}</p>

            <p>Année : {league.year}</p>

            <h2>Statistiques</h2>

            <p>
                Nombre de matchs : {nbMatchs}
            </p>

            <p>
                Nombre de clubs : {nbClubs}
            </p>

            <Link to="/leagues">
                Retour aux championnats
            </Link>
        </div>
    );
}

export default EditDetailsLeague;