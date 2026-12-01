import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";

function EditClub() {
    const { id } = useParams();

    const clubs = useSelector((state) => state.clubs);
    const dispatch = useDispatch();

    const club = clubs.find((club) => club.id === Number(id));

    const [name, setName] = useState(club ? club.name : "");
    const [abbreviation, setAbbreviation] = useState(club ? club.abbreviation : "");
    const [logo, setLogo] = useState(club ? club.logo : "");
    const [country, setCountry] = useState(club ? club.country : "");
    const [city, setCity] = useState(club ? club.city : "");
    const [leagueId, setLeagueId] = useState(club ? String(club.leagueId) : "");

    const leagues = useSelector((state) => state.leagues);

    function handleSubmit(e) {
        e.preventDefault();

        const updatedClub = {
            id: Number(id),
            name: name,
            abbreviation: abbreviation,
            logo: logo,
            country: country,
            city: city,
            leagueId: Number(leagueId)
        };

        dispatch({
            type: "UPDATE_CLUB",
            payload: updatedClub
        });
    }

    if (!club) {
        return <h2>Club introuvable</h2>;
    }

    return (
        <div>
            <h1>Modifier un club</h1>

            <form onSubmit={handleSubmit}>
                <label>Nom du club :</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Abbreviation :</label>
                <input
                    type="text"
                    value={abbreviation}
                    onChange={(e) => setAbbreviation(e.target.value)}
                />

                <label>Logo :</label>
                <input
                    type="text"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                />

                <label>Pays :</label>
                <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                />

                <label>Ville :</label>
                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <label>Championnat :</label>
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

                <button type="submit">Modifier</button>
            </form>

            <Link to="/clubs">Retour aux clubs</Link>
        </div>
    );
}

export default EditClub;