function Searchrepair(props){
    const [repairrecherche, setRepairrecherce] = useState("");
    function Search(){
        props.RechercherRepaire({
            nom: repairrecherche
        })

    }
    
    return(
        <div>
            <input type="text" placeholder="Recherche.." value={repairrecherche} onChange={(e) => setRepairrecherce(e.target.value)}/>
        </div>
    );
}
export default Searchrepair;