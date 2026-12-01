// import {useState} from "react";
// // kaneayto n usestate mn react bach nstaemlo state 

// function Compture(){
//     const [compture, setCompture] = useState(9);
//     return(
//         <div>
//             <h2>{compture}</h2>
//             <button onClick={() => setCompture (compture+ 3)}>
//                 +
//             </button>
//             <button onClick={() => setCompture (compture-2)}>
//                 -
//             </button>
//         </div>
//     );
// }
// export default Compture;

//compture: lqima lhaliya dyal leada 
// setCompture : fonction li kanstaemloha bach nbedlo la valeur
// useState(9): kannchae state olqima lowla dyalha hiya 9


import {useState} from "react";
function Message(){
    const [visible, setVisible] = useState(false);
    return(
        <div>
            <button onClick={()=> setVisible(!visible)}>
                {visible ? "Masquer" : "Afficher"}

            </button>
            {visible && <p>Bonjour Wiam !</p>}
        </div>
    );
}
export default Message;





function MessageInformation(){
    const [info, setInfo] = useState(false)
    return(
        <div>
            <button onClick={() => setInfo(!info)}>
                {info ? "Masquer les informations" : "Afficher les informations"}

            </button>
            {info && <p>Nom:Wiam El Hadri, developpement digitae</p>}
        </div>
    )
}












