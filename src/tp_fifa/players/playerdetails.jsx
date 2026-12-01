import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function DetailPlayer() {
  const { id } = useParams();

  const players = useSelector((state) => state.players);
  const clubs = useSelector((state) => state.clubs);
  const matchs = useSelector((state) => state.matchs);

  const player = players.find((p) => p.id === Number(id));

  if (!player) {
    return <h2>Joueur introuvable</h2>;
  }

  const club = clubs.find(
    (c) => c.id === Number(player.clubId)
  );

  
  const playerMatchs = matchs.filter(
    (match) =>
      match.homeClubId === Number(player.clubId) ||
      match.awayClubId === Number(player.clubId)
  );

  
  const matchsPlayed = playerMatchs.filter(
    (match) => match.status === "Terminé"
  ).length;

  
  const goals = matchs.filter(
     (match) => (match.scorers || []).includes(player.id)
  ).length;

  return (
    <div>
      <h1>Détail du joueur</h1>

      <img
        src={player.photo}
        alt={player.name}
        width="150"
      />

      <h2>{player.name}</h2>

      <p>Âge : {player.age}</p>

      <p>Pays d'origine : {player.country}</p>

      <p>Club : {club ? club.name : "Aucun club"}</p>

      <p>Position : {player.position}</p>

      <p>Numéro : {player.number}</p>

      <h3>Statistiques</h3>

      <p>Nombre de matchs joués : {matchsPlayed}</p>

      <p>Nombre de buts : {goals}</p>

      <Link to="/players">
        Retour à la liste des joueurs
      </Link>
    </div>
  );
}

export default DetailPlayer;