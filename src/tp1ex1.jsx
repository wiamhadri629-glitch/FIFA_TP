import {useState} from "react"
function Tp1ex1(){
    let [pseudo,setPseudo]=useState("");

    return(
        <div>
            Entrez une valeur<input type="text" value={pseudo} onChange ={ (e)=> setPseudo( e.target.value)}  maxLength={20}/>
            <p style={{color : pseudo.length >= 20 ? "red" : "black"}} >{pseudo.length} / {20}</p>
            <div>
                <p>Aperçus en direct</p>
                <p>Bonjour {pseudo === "" ? "annonyme" : pseudo}</p>
            </div>
        </div>
        
    )
}
export default Tp1ex1;