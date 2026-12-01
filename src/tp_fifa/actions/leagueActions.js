const API_URL = "https://worldcup26.ir/get/soccer/leagues";

function mapLeague(l, index) {
    return {
        id: l.id || index + 1,
        name: l.name || l.league_name || l.title || "Championnat " + (index + 1),
        country: l.country || l.country_name || "—",
        season: l.season || l.season_name || "2026-27",
        year: Number(l.year) || 2026,
        statistics: { matchs: 0, clubs: 0 },
        status: l.status || "active",
    };
}

export const fetchLeagues = () => async (dispatch) => {
    try {
        const res = await fetch(API_URL);
        const json = await res.json();
        const list = Array.isArray(json) ? json : json.data || json.leagues || [];

        if (list.length > 0) {
            dispatch({ type: "SET_LEAGUES", payload: list.map(mapLeague) });
        }
    } catch (error) {
        console.warn("API indisponible, données locales utilisées");
    }
};