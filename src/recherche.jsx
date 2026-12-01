import {useState} from "./react"
import Rechercheinput from "./rechercheinput"
function Recherche(){
    const [recherch, setRecherch] = useState("");
    const liste = [
    { id: 1, nom: "banane", type: "fruit" },
    { id: 2, nom: "orange", type: "fruit" },
    { id: 3, nom: "pomme", type: "fruit" },
    { id: 4, nom: "raisin", type: "fruit" },
    { id: 5, nom: "kiwi", type: "fruit" },
    { id: 6, nom: "tomate", type: "legume" },
    { id: 7, nom: "carotte", type: "legume" },
    { id: 8, nom: "pomme de terre", type: "legume" },
    { id: 9, nom: "navet", type: "legume" },
    { id: 10, nom: "poivron", type: "legume" }
]; 
    return(
        <div>
            <Rechercheinput recherch={recherch} setRecherch={setRecherch}/>
            <Rechercheselect/>
            <Resultat/>

        </div>
    );
}
export default Recherche;