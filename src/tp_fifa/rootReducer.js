import { combineReducers } from "redux";

import PlayerReducer from "./reducers/playerReducer";
import MatchReducer from "./reducers/matchReducer";
import ClubReducer from "./reducers/clubReducer";
import LeagueReducer from "./reducers/leagueReducer";
import authReducer from "./reducers/authReducer";

const reducerRoot = combineReducers({
    players: PlayerReducer,
    matchs: MatchReducer,
    clubs: ClubReducer,
    leagues: LeagueReducer,
    auth: authReducer
});

export default reducerRoot;