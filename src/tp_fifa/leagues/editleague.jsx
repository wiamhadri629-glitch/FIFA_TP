import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

function EditLeague() {

    const { id } = useParams();

    const leagues = useSelector((state) => state.leagues);
    const dispatch = useDispatch();

    const league = leagues.find((league) => league.id === Number(id));

    const [name, setName] = useState(league ? league.name : "");
    const [country, setCountry] = useState(league ? league.country : "");
    const [seasonName, setSeasonName] = useState(league ? league.season : "");
    const [seasonYear, setSeasonYear] = useState(league ? String(league.year) : "");

    function handleSubmit(e) {
        e.preventDefault();

        const updatedLeague = {
            ...league,
            name: name,
            country: country,
            season: seasonName,
            year: Number(seasonYear)
        };

        dispatch({
            type: "UPDATE_LEAGUE",
            payload: updatedLeague
        });
    }

    if (!league) {
        return <h2>Championnat introuvable</h2>;
    }

    return (
        <div>
            <h1>Modifier un championnat</h1>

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
                    Modifier
                </button>

            </form>

            <Link to="/leagues">
                Retour aux championnats
            </Link>
        </div>
    );
}

export default EditLeague;