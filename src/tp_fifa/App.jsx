
import { useEffect } from "react";
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchLeagues } from "./actions/leagueActions";
import Navbar from "./components/Navbar";

import Home from "./pages/home";
import About from "./pages/about";
import Login from "./pages/login";
import Register from "./pages/register";
import Logout from "./pages/logout";

import League from "./leagues/league";
import LeagueDetails from "./leagues/leaguedetails";
import AddLeague from "./leagues/addleague";
import EditLeague from "./leagues/editleague";

import Clubs from "./clubs/clubs";
import ClubDetails from "./clubs/clubdetails";
import AddClub from "./clubs/addclub";
import EditClub from "./clubs/editclub";

import Players from "./players/players";
import PlayerDetails from "./players/playerdetails";
import AddPlayer from "./players/addplayer";
import EditPlayer from "./players/editplayer";

import Matchs from "./matchs/matchs";
import MatchDetails from "./matchs/matchdetails";
import AddMatch from "./matchs/addmatch";
import EditMatch from "./matchs/editmatch";


function PrivateRoute() {
    const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
    const dispatch = useDispatch();
    const { pathname } = useLocation();

    const hideNavbar = pathname === "/login" || pathname === "/register";

    useEffect(() => {
        dispatch(fetchLeagues());
    }, [dispatch]);

    return (
        <>
            {!hideNavbar && <Navbar />}

            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route element={<PrivateRoute />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/logout" element={<Logout />} />

                    <Route path="/leagues" element={<League />} />
                    <Route path="/leagues/:id" element={<LeagueDetails />} />
                    <Route path="/addLeague" element={<AddLeague />} />
                    <Route path="/leagues/:id/edit" element={<EditLeague />} />

                    <Route path="/clubs" element={<Clubs />} />
                    <Route path="/clubs/:id" element={<ClubDetails />} />
                    <Route path="/addclub" element={<AddClub />} />
                    <Route path="/clubs/:id/edit" element={<EditClub />} />

                    <Route path="/players" element={<Players />} />
                    <Route path="/players/:id" element={<PlayerDetails />} />
                    <Route path="/addplayer" element={<AddPlayer />} />
                    <Route path="/players/:id/edit" element={<EditPlayer />} />

                    <Route path="/matchs" element={<Matchs />} />
                    <Route path="/matchs/:id" element={<MatchDetails />} />
                    <Route path="/addMatch" element={<AddMatch />} />
                    <Route path="/matchs/:id/edit" element={<EditMatch />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
