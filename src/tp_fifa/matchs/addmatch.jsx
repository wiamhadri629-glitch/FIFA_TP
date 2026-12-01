import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

function AddMatch() {
  const dispatch = useDispatch();

  const leagues = useSelector((state) => state.leagues);
  const clubs = useSelector((state) => state.clubs);

  const [leagueId, setLeagueId] = useState("");
  const [homeClubId, setHomeClubId] = useState("");
  const [awayClubId, setAwayClubId] = useState("");
  const [date, setDate] = useState("");

  const filteredClubs = clubs.filter(
    (club) => club.leagueId === Number(leagueId)
  );

  function handleSubmit(e) {
    e.preventDefault();

    const newMatch = {
      id: Date.now(),
      leagueId: Number(leagueId),
      homeClubId: Number(homeClubId),
      awayClubId: Number(awayClubId),
      date: date,
      status: "À venir",
    };

    dispatch({
      type: "ADD_MATCH",
      payload: newMatch,
    });
  }

  return (
    <>
      <h1>Ajouter un match</h1>

      <form onSubmit={handleSubmit}>
        <label>Championnat :</label>
        <select
          value={leagueId}
          onChange={(e) => {
            setLeagueId(e.target.value);
            setHomeClubId("");
            setAwayClubId("");
          }}
          required
        >
          <option value="">Choisir un championnat</option>

          {leagues.map((league) => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>

        <br />

        <label>Club à domicile :</label>
        <select
          value={homeClubId}
          onChange={(e) => setHomeClubId(e.target.value)}
          required
        >
          <option value="">Choisir le club à domicile</option>

          {filteredClubs.map((club) => (
            <option key={club.id} value={club.id}>
              {club.name}
            </option>
          ))}
        </select>

        <br />

        <label>Club à l'extérieur :</label>
        <select
          value={awayClubId}
          onChange={(e) => setAwayClubId(e.target.value)}
          required
        >
          <option value="">Choisir le club à l'extérieur</option>

          {filteredClubs
            .filter((club) => club.id !== Number(homeClubId))
            .map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
        </select>

        <br />

        <label>Date et heure :</label>
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <br />

        <label>Statut :</label>
        <input type="text" value="À venir" readOnly />

        <br />

        <button type="submit">Ajouter</button>
      </form>

      <Link to="/matchs">
        <button>Retour à la liste des matchs</button>
      </Link>
    </>
  );
}

export default AddMatch;