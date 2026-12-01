import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

function AddPlayer() {
  const dispatch = useDispatch();
  const clubs = useSelector((state) => state.clubs);

  
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [position, setPosition] = useState("");
  const [number, setNumber] = useState("");
  const [country, setCountry] = useState("");
  const [photo, setPhoto] = useState("");
  const [clubId, setClubId] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newPlayer = {
      id: Date.now(),
      name: name,
      age: Number(age),
      position: position,
      number: Number(number),
      country: country,
      photo: photo,
      clubId: Number(clubId),
    };

    
    dispatch({
      type: "ADD_PLAYER",
      payload: newPlayer,
    });

  }

  return (
    <div>
      <h1>Ajouter un joueur</h1>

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
          <label>Photo du joueur :</label>
          <input
            type="text"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            placeholder="URL de la photo"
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

        
        <button type="submit">Ajouter</button>

        <Link to="/players">
          Retour à la liste des joueurs
        </Link>
      </form>
    </div>
  );
}

export default AddPlayer;