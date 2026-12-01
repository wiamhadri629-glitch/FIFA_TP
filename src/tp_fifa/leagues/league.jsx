import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
function League() {
         const leagues = useSelector((state) => state.leagues);
         return(
            <div>
                <h2>List des championnats</h2>
                <Link to="/addLeague">Ajouter un championnat</Link>
                <h2> Nombre total des championnats : {leagues.length}</h2>

                {leagues.map((league) => {
                    return (
                       <div key ={league.id}>
                          <h3>{league.name}</h3>
                          <p>Pays: {league.country}</p>
                          <p>
                            Saison : {league.season?.display_name} 
                          </p>

                          <Link to={`/leagues/${league.id}/edit`}>
                             Modifier
                          </Link>

                          <Link to={`/leagues/${league.id}`}>
                             Details 
                          </Link>

                       </div>
                    );

                })}
            </div>
         );
}
export default League;