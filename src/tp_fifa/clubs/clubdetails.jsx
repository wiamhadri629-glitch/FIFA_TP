import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function ClubDetails() {
    const { id } = useParams();

    const clubs = useSelector((state) => state.clubs);
    const players = useSelector((state) => state.players);
    const matchs = useSelector((state) => state.matchs);
    const leagues = useSelector((state) => state.leagues);

    const club = clubs.find((club) => club.id === Number(id));

    if (!club) {
        return <h2>Club introuvable</h2>;
    }

    const league = leagues.find(
        (league) => league.id === club.leagueId
    );

    const clubPlayers = players.filter(
        (player) => player.clubId === club.id
    );

    const clubMatchs = matchs.filter(
        (match) =>
            match.homeClubId === club.id ||
            match.awayClubId === club.id
    );

    const playedMatchs = clubMatchs.filter(
        (match) => match.status === "Terminé"
    );

    const wonMatchs = playedMatchs.filter((match) => {
        if (match.homeClubId === club.id) {
            return Number(match.homeScore) > Number(match.awayScore);
        } else {
            return Number(match.awayScore) > Number(match.homeScore);
        }
    });

    return (
        <div>
            <h1>Détail du club</h1>

            <img src={club.logo} alt={club.name} width="150" />

            <h2>{club.name}</h2>
            <p>Abbreviation : {club.abbreviation}</p>
            <p>Pays : {club.country}</p>
            <p>Ville : {club.city}</p>

            <p>
                Championnat : {league ? league.name : "Non spécifié"}
            </p>

            <h2>Statistiques</h2>

            <p>Nombre de joueurs : {clubPlayers.length}</p>
            <p>Matchs joués : {playedMatchs.length}</p>
            <p>Matchs gagnés : {wonMatchs.length}</p>

            <h2>Liste des joueurs</h2>

            <div>
                {clubPlayers.map((player) => (
                    <div key={player.id}>
                        <img
                            src={player.photo}
                            alt={player.name}
                            width="80"
                        />

                        <h3>{player.name}</h3>
                        <p>Numéro : {player.number}</p>
                        <p>Position : {player.position}</p>
                    </div>
                ))}
            </div>

            <Link to="/clubs">
                Retour aux clubs
            </Link>
        </div>
    );
}

export default ClubDetails;