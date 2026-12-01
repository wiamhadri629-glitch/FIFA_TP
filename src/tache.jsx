function Tache(props){
    return(
        <div>
            <p style = {{textDecoration: props.tache.statut === "Termine" ? "line-through" : "none"}}>
                {props.tache.texte}
            </p>
            <input type="checkbox" checked={props.tache.statut === "Termine" } onChange={() => props.basculerTache(props.tache.id)}/>
            <button onClick={() => props.supprimerTache(props.tache.id)}>Supprimer</button>
        </div>
    );
}
export default Tache;