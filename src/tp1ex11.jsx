import {useState} from "react";
function Tp1ex11(){
    const [pseudo, setPseudo] = useState("");
    let max = 20;
    return(
        <div>
            <input type="text" value={pseudo} onChange={(e) => setPseudo(e.target.value)}
            maxLength={max}/>
            <p style={{color: pseudo.length >= max ? "red" : "black"}}>
                {pseudo.length}/ {max}
            </p>
            <div>
                <p>Apercus en direct</p>
                <p>Bonjour {pseudo === "" ? "annonyme" : pseudo}</p>
            </div>
        </div>

    );
}
export default Tp1ex11
































// pseudo : lqima lhaliya 
// setPseudo: fonction li kanstaemloha bach nbedlo dikchi li fchamp
// useState : kanhadedo lqima leawaliya dyal champ 
// onChange : kadkhadem code li fwest mna (kadkon eandna champ kawya kadzida value dyalna li howa pseudo)
//e.traget : kayetina element li kaywqae elih li wqaf fih event
// e: event
// e.traet.value : kayetina nas li dakhel input