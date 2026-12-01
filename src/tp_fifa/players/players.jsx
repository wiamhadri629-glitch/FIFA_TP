import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Players() {
  const players = useSelector((state) => state.players);

  return (
    <>
      <h1>Liste des joueurs</h1>

      <Link to="/addplayer">
        <button>Ajouter un joueur</button>
      </Link>

      <h3>Nombre total des joueurs : {players.length}</h3>

      {players.map((player) => (
        <div key={player.id}>
          <img src={player.photo} alt={player.name} width="150" />

          <h2>{player.name}</h2>

          <p>Numéro : {player.number}</p>

          <Link to={`/players/${player.id}/edit`}>
            <button>Modifier</button>
          </Link>

          <Link to={`/players/${player.id}`}>
            <button>Détail</button>
          </Link>
        </div>
      ))}
    </>
  );
}

export default Players;