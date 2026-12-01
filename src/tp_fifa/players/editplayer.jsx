import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

function EditPlayer() {
  const dispatch = useDispatch();
  const { id } = useParams();

  const players = useSelector((state) => state.players);
  const clubs = useSelector((state) => state.clubs);

  const player = players.find((p) => p.id === Number(id));

  const [name, setName] = useState(player?.name || "");
  const [age, setAge] = useState(player?.age || "");
  const [position, setPosition] = useState(player?.position || "");
  const [number, setNumber] = useState(player?.number || "");
  const [country, setCountry] = useState(player?.country || "");
  const [photo, setPhoto] = useState(player?.photo || "");
  const [clubId, setClubId] = useState(player?.clubId || "");

  function handleSubmit(e) {
    e.preventDefault();

    const updatedPlayer = {
      id: player.id,
      name: name,
      age: Number(age),
      position: position,
      number: Number(number),
      country: country,
      photo: photo,
      clubId: Number(clubId),
    };

    dispatch({
      type: "UPDATE_PLAYER",
      payload: updatedPlayer,
    });
  }

  if (!player) {
    return <h2>Joueur introuvable</h2>;
  }

  return (
    <div>
      <h1>Modifier un joueur</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom du joueur :</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Âge :</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Position :</label>
          <input
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Numéro :</label>
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Pays d'origine :</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Photo :</label>
          <input
            type="text"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Club :</label>

          <select
            value={clubId}
            onChange={(e) => setClubId(e.target.value)}
            required
          >
            <option value="">Choisir un club</option>

            {clubs.map((club) => (
              <option key={club.id} value={club.id}>
                {club.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" >Modifier</button>

        <Link to="/players">
          Retour à la liste des joueurs
        </Link>
      </form>
    </div>
  );
}

export default EditPlayer;