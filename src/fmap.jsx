function Fmap(){
    const produits = ["clavier", "souris", "casque"];
    return(
        <div>
            {produits.map((produit, index) =>(
                <p key={index}>{produit}</p>
            ))}
        </div>
    );
}
export default Fmap;