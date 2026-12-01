const initialState = [
    { id: 1, name: "Manchester City", abbreviation: "MCI", city: "Manchester", logo: "", country: "Angleterre", leagueId: 1 },
    { id: 2, name: "Arsenal", abbreviation: "ARS", city: "Londres", logo: "", country: "Angleterre", leagueId: 1 },
    { id: 3, name: "Real Madrid", abbreviation: "RMA", city: "Madrid", logo: "", country: "Espagne", leagueId: 2 },
    { id: 4, name: "FC Barcelona", abbreviation: "FCB", city: "Barcelone", logo: "", country: "Espagne", leagueId: 2 },
    { id: 5, name: "Wydad AC", abbreviation: "WAC", city: "Casablanca", logo: "", country: "Maroc", leagueId: 3 },
    { id: 6, name: "Raja CA", abbreviation: "RCA", city: "Casablanca", logo: "", country: "Maroc", leagueId: 3 },
    { id: 7, name: "AC Milan", abbreviation: "ACM", city: "Milan", logo: "", country: "Italie", leagueId: 4 },
];

function ClubReducer(state = initialState, action) {
    switch (action.type) {
        case "ADD_CLUB":
            return [...state, action.payload];

        case "UPDATE_CLUB":
            return state.map((club) =>
                club.id === action.payload.id ? action.payload : club
            );

        default:
            return state;
    }
}

export default ClubReducer;