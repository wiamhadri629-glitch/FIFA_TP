import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function DetailMatch() {
   const { id } = useParams();

   const matchs = useSelector((state) => state.matchs);
   const clubs = useSelector((state) => state.clubs);
   const leagues = useSelector((state) => state.leagues);
   const players = useSelector((state) => state.players);

   const match = matchs.find(
     (match) => match.id === Number(id)
   );

   if (!match) {
     return <h2>Match introuvable</h2>;
   }

   const homeClub = clubs.find(
     (club) => club.id === match.homeClubId
   );

   const awayClub = clubs.find(
     (club) => club.id === match.awayClubId
   );

   const league = leagues.find(
     (league) => league.id === match.leagueId
   );

   const isUpcoming = match.status === "À venir";

   const duration = isUpcoming ? 0 : match.duration;

   const homeScore = isUpcoming ? 0 : match.homeScore;

   const awayScore = isUpcoming ? 0 : match.awayScore;

   const scorers = isUpcoming ? [] : match.scorers || [];

   const homeScorers = players.filter(
     (player) =>
       scorers.includes(player.id) &&
       player.clubId === match.homeClubId
   );

   const awayScorers = players.filter(
     (player) =>
       scorers.includes(player.id) &&
       player.clubId === match.awayClubId
   );

   let winner = "Match nul";

   if (isUpcoming) {
     winner = "À déterminer";
   } else if (homeScore > awayScore) {
     winner = homeClub?.name;
   } else if (awayScore > homeScore) {
     winner = awayClub?.name;
   }

   return (
     <>
       <h1>Détails du match</h1>

       <p>Club gagnant : {winner}</p>

       <p>Championnat : {league?.name}</p>

       <p>Pays : {league?.country}</p>

       <p>Date du match : {match.date}</p>

       <p>Durée du match : {duration} minutes</p>

       <p>Statut : {match.status}</p>

       <h2>Club à domicile : {homeClub?.name}</h2>

       <p>Score : {homeScore}</p>

       <p>Joueurs ayant marqué :</p>

       {homeScorers.map((player) => (
         <p key={player.id}>{player.name}</p>
       ))}

       <h2>Club à l'extérieur : {awayClub?.name}</h2>

       <p>Score : {awayScore}</p>

       <p>Joueurs ayant marqué :</p>

       {awayScorers.map((player) => (
         <p key={player.id}>{player.name}</p>
       ))}

       <Link to="/matchs">
         <button>Retour à la liste des matchs</button>
       </Link>
     </>
   );
}

export default DetailMatch;
