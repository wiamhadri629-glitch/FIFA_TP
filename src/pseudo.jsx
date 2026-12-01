import {useState} from "react";
function Pseudo(){
    const [pseudo, setPseudo] = useState("");
    return(
        <div>
            <input type="text" value={pseudo} maxLength={20} onChange={(e) => setPseudo(e.target.value) }/>
            <p style = {{color: pseudo.length >= 20 ? "red" : "black"}}>{pseudo.length}/20</p>
            <div>
                <p>Aprecus en direct</p>
                <p>Bonjour {pseudo === "" ? "annonyme" : pseudo }</p>
            </div>


        </div>
    );
}
export default Pseudo 

