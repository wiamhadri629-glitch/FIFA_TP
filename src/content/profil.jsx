import Detail from "./detail";
import Generale from "./generale";
import Other from "./other";
import "../component.css";
function Profil(){
    return(
        <div className="profil">
            <h2 id="titre-pro">Student Profile Page Designe Example</h2>
            <p id="prg-pro">A responsive student profile page designe</p>
            <div className="prof-det">
                <Detail/>
            </div>
            <div className="prof-go">
                <Generale/>
                <Other/>
            </div>
        </div>
    );
}
export default Profil;