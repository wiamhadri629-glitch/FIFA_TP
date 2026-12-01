import { useState} from "react";
import Addrepaire from "./addrepaire";
function Repairlist(){
    const [repairs, setRepairs] = useState([]);
    const [repsearch, setRepsearche] = useState("");
    const [results, setResults] = useState([]);

    function AjouterRepaire(nvrepaire){
        setRepairs([...repairs, nvrepaire]);
    }

    function RechercherRepaire(textrecherche){
        const res = repairs.filter((repair) => repair.nom.includes(textrecherche) )

        setResults(res)

    }

    const listaffiche = repsearch  === "" ? repairs : results;
    return(
        <div>
          <Addrepaire AjouterRepaire={AjouterRepaire}/>
          <Searchrepair RechercherRepaire={RechercherRepaire}/>
        </div>
        {listaffiche.map((rep,index) => (
            <Repaircard key={inex} rep ={rep}/>
        ))}
    );
}
export default Repairlist;