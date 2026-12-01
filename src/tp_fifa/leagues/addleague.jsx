
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

function AddLeague() {
    const dispatch = useDispatch();
   

    const [name, setName] = useState("");
    const [country, setCountry] = useState("");
    const [seasonName, setSeasonName] = useState("");
    const [seasonYear, setSeasonYear] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        const newLeague = {
            id: Date.now(),
            name: name,
            country: country,
            season: seasonName,
            Year: Number(seasonYear),
            statistics: {
                matchs: 0,
                clubs: 0
            },
            status: "active"
        };

        dispatch({
            type: "ADD_LEAGUE",
            payload: newLeague
        });

    }

    return (
        <div>
            <h1>Ajouter un championnat</h1>

            <form onSubmit={handleSubmit}>
                <label>Nom du championnat :</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Pays :</label>
                <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                />

                <label>Nom de la saison :</label>
                <input
                    type="text"
                    value={seasonName}
                    onChange={(e) => setSeasonName(e.target.value)}
                />

                <label>Année de la saison :</label>
                <input
                    type="text"
                    value={seasonYear}
                    onChange={(e) => setSeasonYear(e.target.value)}
                />

                <button type="submit">
                    Ajouter
                </button>
            </form>

            <Link to="/leagues">
                Retour aux championnats
            </Link>
        </div>
    );
}

export default AddLeague;
