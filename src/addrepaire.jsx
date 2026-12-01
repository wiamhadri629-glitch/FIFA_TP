import { useState } from "react";
function Addrepaire(props){
    const [nom, setNom] = useState("");
    const [desc, setDesc] = useState("");
    const [type, setType] = useState("");
    function Envoyerdemande(){
        props.AjouterRepaire({
            nom: nom,
            desc: desc,
            type: type
        });
    }
    

    return(
        <div>
            <input type ="text" placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
            <input type = "text" placeholder="Description du probleme" value={desc} onChange={(e) => setDesc(e.target.value)}/>
            <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="VTT">VTT</option>
                <option value="Velo de ville">Velo de ville</option>
                <option value="Velo electrique">Velo electrique</option>
            </select>
            <button onClik ={Envoyerdemande}>Ajouter Demande</button>

        </div>
    );
}export default Addrepaire;