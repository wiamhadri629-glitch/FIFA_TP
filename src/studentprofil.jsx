import {useState} from "react";
function Studentprofil(){
    const [isVisible, setIsvisible] = useState(false);
    return(
        <div>
            <button onClick={() => setIsvisible(!isVisible)}>
                {isVisible ? "Masquer mon profil" : "Afficher mon profil"}
            </button>
            {isVisible ? (
              <div>
                <p>Nom:saad</p>
                <p>Filire: dev</p> 
              </div>
            ) : (
                <p>Les informations sont masquées</p>
            )}
        </div>
    );
}
export default Studentprofil;
//  function Studentprofil(){
//     const [visible, setVisible] = useState(false);
//     let contnue;

//     if (visible === true){
//         contnue =(
//           <div>
//             <p>Nom:saad</p>
//             <p>Filire: dev</p>
//           </div>
//         );
//     }else{
//         contenu =  <p>Les informations sont masquées </p>
//     }
//     return(
//         <div>
//             <button onClick={() => setVisible(!visible)}>
//                 {visible ?  "Masquer mon profil" : "Afficher mon profil"}
//             </button>
//             {contenu}
//         </div>
//     );

//  }