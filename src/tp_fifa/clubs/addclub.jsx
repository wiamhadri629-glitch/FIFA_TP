import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

function AddClub() {
    const leagues = useSelector((state) => state.leagues);

    const dispatch = useDispatch();
    
    const [name, setName] = useState("");
    const [abbreviation, setAbbreviation] = useState("");
    const [logo, setLogo] = useState("");
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [leagueId, setLeagueId] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        const newClub = {
            id: Date.now(),
            name: name,
            abbreviation: abbreviation,
            logo: logo,
            country: country,
            city: city,
            leagueId: Number(leagueId)
        };

        dispatch({
            type: "ADD_CLUB",
            payload: newClub
        });

        
    }

    return (
        <div>
            <h2>Ajouter un club</h2>

            <form onSubmit={handleSubmit}>
                <label>Nom du club</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Abréviation</label>
                <input
                    type="text"
                    value={abbreviation}
                    onChange={(e) => setAbbreviation(e.target.value)}
                />

                <label>Logo</label>
                <input
                    type="text"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                />

                <label>Pays</label>
                <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                />

                <label>Ville</label>
                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <label>Championnat</label>
                <select
                    value={leagueId}
                    onChange={(e) => setLeagueId(e.target.value)}
                >
                    <option value="">Choisir un championnat</option>

                     {leagues.map((league) => (
                        <option key={league.id} value={league.id}>
                            {league.name}
                    </option>
                    ))}
                </select>

                <button type="submit">Ajouter</button>
            </form>

            <Link to="/clubs">Retour aux clubs</Link>
        </div>
    );
}

export default AddClub;