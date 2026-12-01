import {useState} from "react";
import Pasincremment from "../tp2/pasincrement";
import Pasdecrement from "../tp2/pasincrement";
import Valeur from "../tp2/valeur";
function Counter(){
    const [counter, setCounter] = useState(0);
    const [inc, setInc] = useState(2);
    const [dec, setDec] = useState(2);
    return(
        <div>
            <Valeur counter={counter}/>
            <button onClick={()=> setCounter(counter + inc)}>
                Incrémenter
            </button>
            <button onClick = {() => setCounter(counter - dec)}>
                Décrémenter
            </button>
            <button onClick = {() => setCounter(0)}>
                Initialiser
            </button>
            <Pasincremment changer={setInc}/>
            <Pasdecrement changer={setDec}/>

        </div>
    );
}
export default Counter;