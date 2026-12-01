import {useState} from "react";
function Form2(){
    const [nom,setNom] = useState("");

    return(
        <div>
            <input type="text" value ={nom} onChange={(e)=> setNom(e.target.value)}/>
        </div>

    );

}
export default Form2;

// value : kadkhali nom mrtabet b input 
// onChange: hiya fonction katkhdem mli utilisateur kaybdel chihaja f input 
//e.traget.value: kadjib nas li keto utilisateur 
// setNom: kathadet lqima 
//e: katmtel event li wqae bhal hna tbdlat lqima 
//e.traget hna input howa element li wqae ih event 
// .traget.value: hiya lqima lhaliya li kayna f input 
// mlli utlilsateur ghaykteb sara f input : e,traget.value kadetina sara mn baed karjae setNom("sara")ohna nom kadrjae fiha sara 
<input onChange={(e)=> console.log(e.target.value)}/>
// result:
//s
//sa
//sar
// sara  hit onchange katkhdem kolma wqae chi event finput o e.traget.value kadjib lqima li kayna fdik lwaqt 
//hna staemln e.traget.value hit mhtajin event li wqae bach nweslo n element li tbedlat la valur dyalo omno njibo texte lmtob 
<input type="email" value={}/>

function Formulaire(){
    const [prenom,setPrenom] = useState("");
    function envoyer(e){
        e.preventDefault()
        alert("Formulaire envoyer");
        
    }
    return(
        <form onSubmit={envoyer}>
            <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
            <button type="submit">Envoyer</button>
        </form>
    );
}

// form : formulaire dyalna 
// onSubmit={envoyer}: mli nsardo formulaire tkhdem fonction
//type="submit": button lmseeol ela irsal formulaire 

//e.preventDefault(): katmnae solok leiftiradi 
