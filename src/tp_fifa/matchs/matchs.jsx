import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Matchs() {
  const matchs = useSelector((state) => state.matchs);
  const clubs = useSelector((state) => state.clubs);

  return (
    <div>
      <h1>Liste des matchs</h1>

      <Link to="/addMatch">
        <button>Ajouter un match</button>
      </Link>

      <h3>Nombre total des matchs : {matchs.length}</h3>

      {matchs.map((match) => {
        const homeClub = clubs.find(
          (club) => club.id === match.homeClubId
        );

        const awayClub = clubs.find(
          (club) => club.id === match.awayClubId
        );

        return (
          <div key={match.id}>
            <h2>
              {homeClub?.name} - {awayClub?.name}
            </h2>

            <p>Statut : {match.status}</p>

            {match.status === "Terminé" && (
              <p>
                Score : {match.homeScore} - {match.awayScore}
              </p>
            )}

            <Link to={`/matchs/${match.id}/edit`}>
              <button>Modifier</button>
            </Link>

            <Link to={`/matchs/${match.id}`}>
              <button>Détail</button>
            </Link>
          </div>
        );
      })}
    </div>
  );
}

export default Matchs;
