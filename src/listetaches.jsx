    import Tache from "./tache";
    import { useState } from "react";
    function ListeTaches(){
        const [taches, setTaches] = useState([
            { id: 5, texte: "Maîtriser UML", statut: "Termine" },
            { id: 7, texte: "Réviser JS", statut: "En cours" }
        ]);;
        const [nvtache, setNvtache] = useState("");
        function AjouterTache(e){
            e.preventDefault();
            if (nvtache.trim() != ""){
                const nouvelletache = {
                    id: Date.now(),
                    texte: nvtache,
                    statut : "En cours"
                };
                setTaches([...taches, nouvelletache]);
                setNvtache("");
            }

        }

        function basculerTache(id){
            setTaches(
                taches.map((tache) =>{
                    if(tache.id === id){
                        return{
                            ...tache,
                            statut: tache.statut === "Termine" ? "En cours" : "Termine"
                        };
                    }else{
                        return tache;
                    }

                })
            );
        }

        function  supprimerTache(id){
            setTaches(
                taches.filter((tache) => tache.id !== id)
            );
        }
        const X = taches.filter(
            (tache) => tache.statut === "En cours").length;
        const Y = taches.length;

    


        return(
            <div>
                <input type="text" value={nvtache} onChange={(e) => setNvtache(e.target.value)}/>
                <button onClick={AjouterTache}>Ajouter</button>
                {taches.map((tache => (
                    <Tache key = {tache.id} tache = {tache} supprimierTache = {supprimerTache} basculerTache={basculerTache}/>
                )))}

                {Y === 0 ?(
                    <p>Aucune tâche pour le moment</p>
                ) : (
                    <p>
                        {X} taches(s) restante(s) sur {Y}
                    </p>
                )}

            </div>
        );
    }

    export default ListeTaches;


