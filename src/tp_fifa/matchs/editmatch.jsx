import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function EditMatch() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const matchs = useSelector((state) => state.matchs);
  const players = useSelector((state) => state.players);

  const match = matchs.find((match) => match.id === Number(id));

  const [homeScore, setHomeScore] = useState(match?.homeScore || 0);
  const [awayScore, setAwayScore] = useState(match?.awayScore || 0);
  const [scorers, setScorers] = useState(match?.scorers || []);
  const [duration, setDuration] = useState(match?.duration || 90);
  const [status, setStatus] = useState(match?.status || "À venir");

  if (!match) {
    return <h2>Match introuvable</h2>;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const updatedMatch = {
      ...match,
      homeScore: Number(homeScore),
      awayScore: Number(awayScore),
      scorers: scorers,
      duration: Number(duration),
      status: status,
    };

    dispatch({
      type: "UPDATE_MATCH",
      payload: updatedMatch,
    });
  }

  return (
    <>
      <h1>Modifier le match</h1>

      <form onSubmit={handleSubmit}>
        <label>Score du club à domicile :</label>
        <input
          type="number"
          min="0"
          value={homeScore}
          onChange={(e) => setHomeScore(e.target.value)}
          required
        />

        <br />

        <label>Score du club à l'extérieur :</label>
        <input
          type="number"
          min="0"
          value={awayScore}
          onChange={(e) => setAwayScore(e.target.value)}
          required
        />

        <br />

        <label>Joueurs qui ont marqué :</label>
        <select
          multiple
          value={scorers.map(String)}
          onChange={(e) =>
            setScorers(
              Array.from(e.target.selectedOptions, (option) =>
                Number(option.value)
              )
            )
          }
        >
          {players.map((player) => (
            <option key={player.id} value={player.id}>
              {player.name}
            </option>
          ))}
        </select>

        <br />

        <label>Durée du match (minutes) :</label>
        <input
          type="number"
          min="1"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          required
        />

        <br />

        <label>Statut :</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="À venir">À venir</option>
          <option value="En cours">En cours</option>
          <option value="Terminé">Terminé</option>
        </select>

        <br />

        <button type="submit">Enregistrer</button>
      </form>

      <Link to="/matchs">
        <button>Retour à la liste des matchs</button>
      </Link>
    </>
  );
}

export default EditMatch;